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

// Re-renders replace the shadow's <style>, so overrides go in adoptedStyleSheets.
// While open, the window sits above the sticky header and WhatsApp button (z-50 / z-40).
const BUBBLE_CSS = `
  .chat-bubble-widget:has(.chat-window.expanded) { z-index: 55 !important; }
  .chat-window { max-height: calc(100dvh - 108px); }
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
  sheet.replaceSync(BUBBLE_CSS);
  root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
}

/**
 * Cloudflare AI Search chat bubble (bottom-right, above WhatsApp). Loaded after idle / first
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
        '--chat-bubble-button-right': '20px',
        '--chat-bubble-button-bottom': '88px',
        '--chat-bubble-button-z-index': '40'
      }}
    />
  );
}
