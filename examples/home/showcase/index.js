// A tab's content is made the first time the tab opens, so the page loads
// only the admin until the reader asks for more.
const capabilities = 'assistant feedback proposals conversation-create conversation-manage interlocutors';
const open = {
  admin(panel) {
    const frame = panel.querySelector('iframe');
    if (!frame.getAttribute('src')) frame.setAttribute('src', frame.dataset.src);
  },
  async chat(panel) {
    panel.innerHTML = `<sf-chat-window id="showcase-chat" capabilities="${capabilities}" embedded></sf-chat-window>`;
    await import('./chat.js');
  },
  async editor(panel) {
    // sf-editor of the Editor set takes the structured-content Document the
    // retired sf-editor-content edited.
    panel.innerHTML = '<div class="showcase__frame showcase__frame--scroll"><sf-editor id="showcase-editor"></sf-editor></div>';
    await import('./editor.js');
  },
};
const opened = new Set();
const show = (index) => {
  const panel = document.querySelector(`[data-panel-index="${index}"]`);
  if (!panel || opened.has(panel)) return;
  opened.add(panel);
  open[panel.dataset.panel](panel);
};
const tabs = document.querySelector('[data-showcase]');
tabs.addEventListener('sf-tabs-change', (event) => show(event.detail.current));
// The home page fills this frame's place until its document paints (owner C463,
// scripts/home-demo-box.mjs); this script runs after the first paint, so the
// page's fill is done with.
try { if (parent !== window) frameElement?.parentElement?.setAttribute('data-home-demo', 'drawn'); } catch {}
// sf-tabs moves its panels into its own markup when it draws, and a frame that is
// moved loads its page again: the admin frame used to load twice, the first load
// thrown away. It gets its address once its panel stands in the drawn tabs.
const start = () => {
  if (!document.querySelector('[data-panel-index="0"]')?.closest('[role="tabpanel"]')) return false;
  show(0);
  return true;
};
if (!start()) {
  const watch = new MutationObserver(() => { if (start()) watch.disconnect(); });
  watch.observe(tabs, {childList: true, subtree: true});
}
