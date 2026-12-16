// The canvas holds HTML produced by SF.Composition.render for this Document.
// The overlay draws editor chrome over it and never changes it.
const initializeOverlayExample = async () => {
  await customElements.whenDefined('sf-editor-overlay');
  const overlay = document.querySelector('#overlay-example');
  const status = document.querySelector('#overlay-example-status');
  if (!overlay || overlay.dataset.exampleReady === 'true') return;
  overlay.dataset.exampleReady = 'true';
  const text = (value) => [{ type: 'text', value }];
  const model = {
    schema: 'simai.composition.document',
    schema_version: 1,
    id: 'overlay-example',
    profile: 'ui-layout',
    root: { id: 'page', type: 'layout.section', slots: { default: [
      { id: 'title', type: 'content.heading', data: { level: 3, content: text('About us') } },
      { id: 'about', type: 'content.paragraph', data: { content: text('We build tools for websites.') } },
    ] } },
  };
  const names = { 'layout.section': 'Section', 'content.heading': 'Heading', 'content.paragraph': 'Paragraph' };
  overlay.attach({ canvas: document.querySelector('#overlay-example-canvas') });
  overlay.setDocument({ document: model, options: { describe: (node) => ({ label: names[node.type] || node.type }) } });
  overlay.setActions({ actions: [{ id: 'duplicate', label: 'Duplicate' }, { id: 'remove', label: 'Delete' }] });
  overlay.addEventListener('sf-editor-overlay-select', (event) => { status.textContent = event.detail.node_id ? `Selected node ${event.detail.node_id}.` : 'Selection cleared.'; });
  overlay.addEventListener('sf-editor-overlay-apply', (event) => { status.textContent = `Action ${event.detail.action} for node ${event.detail.ids[0]}. The application makes the change.`; });
  overlay.addEventListener('sf-editor-overlay-insert', (event) => { status.textContent = `Insert into “${event.detail.slot}”, position ${event.detail.index + 1}.`; });
};

initializeOverlayExample();
