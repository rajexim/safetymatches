import { useEffect } from 'react';
import { AI_SEARCH_URL } from '../config/aiSearch';

let loadPromise = null;

function loadAiChat() {
  if (!loadPromise) {
    loadPromise = import('@cloudflare/ai-search-snippet/chat').catch((err) => {
      loadPromise = null;
      throw err;
    });
  }
  return loadPromise;
}

// The snippet pins the bubble and its window to the right inside its shadow root,
// and re-renders replace the shadow's <style>, so the override goes in adoptedStyleSheets.
// While open, the window sits above the sticky header and WhatsApp button (z-50 / z-40).
const BUBBLE_LEFT_CSS = `
  .chat-bubble-widget { left: 20px !important; right: auto !important; }
  .chat-bubble-widget:has(.chat-window.expanded) { z-index: 55 !important; }
  .chat-window {
    left: 0 !important;
    right: auto !important;
    transform-origin: bottom left !important;
    max-height: calc(100dvh - 40px);
  }
  @media (max-width: 480px) {
    .chat-bubble-widget { left: 12px !important; }
    .chat-window { width: calc(100vw - 24px) !important; }
  }
`;

const CHAT_TRANSLATIONS = {
  chatTitle: 'Glovel Matches Assistant',
  chatPlaceholder: 'Ask about products, MOQ, packing or shipping...',
  chatEmptyTitle: 'Hi! How can we help?',
  chatEmptyDescription: 'Ask about our safety matches, minimum order, packaging, certifications or export shipping.',
  openChatAriaLabel: 'Open Glovel Matches AI assistant'
};

async function configureBubble() {
  await customElements.whenDefined('chat-bubble-snippet');
  const bubble = document.querySelector('chat-bubble-snippet');
  if (!bubble) return;
  bubble.translations = CHAT_TRANSLATIONS;
  const root = bubble.shadowRoot;
  if (!root || !('adoptedStyleSheets' in root)) return;
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(BUBBLE_LEFT_CSS);
  root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
}

/**
 * Cloudflare AI Search chat bubble (bottom-left). Loaded after idle / first
 * interaction so it stays off the LCP path.
 */
export default function AiSearchWidgets() {
  useEffect(() => {
    let idleId = 0;
    let timeoutId = 0;
    let loaded = false;

    const load = () => {
      if (loaded) return;
      loaded = true;
      cleanup();
      loadAiChat().then(configureBubble).catch(() => {});
    };

    const onInteract = () => load();

    const cleanup = () => {
      if (idleId && 'cancelIdleCallback' in window) window.cancelIdleCallback(idleId);
      if (timeoutId) window.clearTimeout(timeoutId);
      window.removeEventListener('scroll', onInteract, { capture: true });
      window.removeEventListener('pointerdown', onInteract, { capture: true });
      window.removeEventListener('keydown', onInteract, { capture: true });
    };

    window.addEventListener('scroll', onInteract, { once: true, passive: true, capture: true });
    window.addEventListener('pointerdown', onInteract, { once: true, capture: true });
    window.addEventListener('keydown', onInteract, { once: true, capture: true });

    if ('requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(load, { timeout: 6000 });
    } else {
      timeoutId = window.setTimeout(load, 4000);
    }

    return cleanup;
  }, []);

  return (
    <chat-bubble-snippet
      api-url={AI_SEARCH_URL}
      theme="light"
      style={{
        '--search-snippet-primary-color': '#f59e0b',
        '--search-snippet-primary-hover': '#d97706',
        '--chat-bubble-button-size': '56px',
        '--chat-bubble-button-z-index': '40'
      }}
    />
  );
}
