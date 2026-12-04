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
// The bubble sits just above the vertical middle (WhatsApp sits just below it); while open,
// the widget drops to the bottom so the window gets full height above the header (z-50).
const BUBBLE_CSS = `
  .chat-bubble-widget::before {
    content: 'AI Assistant';
    position: absolute;
    bottom: calc(100% + 6px);
    right: 0;
    padding: 3px 8px;
    border-radius: 999px;
    background: #0f172a;
    color: #fff;
    font-size: 11px;
    font-weight: 700;
    line-height: 1.3;
    white-space: nowrap;
    box-shadow: 0 4px 12px rgba(15, 23, 42, 0.25);
  }
  .chat-bubble-widget:has(.chat-window.expanded) { z-index: 55 !important; bottom: 20px !important; }
  .chat-bubble-widget:has(.chat-window.expanded)::before { display: none; }
  .chat-window { max-height: calc(100dvh - 40px); }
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
 * Cloudflare AI Search chat bubble (right edge, middle, above WhatsApp). Loaded after idle / first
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
        '--chat-bubble-button-bottom': 'calc(50% + 6px)',
        '--chat-bubble-button-z-index': '40'
      }}
    />
  );
}
