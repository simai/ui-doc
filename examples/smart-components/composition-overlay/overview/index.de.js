// Die Arbeitsfläche enthält das HTML aus SF.Composition.render. Das Overlay zeichnet seine Bedienelemente darüber.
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
      { id: 'title', type: 'content.heading', data: { level: 3, content: text('Über uns') } },
      { id: 'about', type: 'content.paragraph', data: { content: text('Wir entwickeln Werkzeuge für Websites.') } },
    ] } },
  };
  const names = { 'layout.section': 'Bereich', 'content.heading': 'Überschrift', 'content.paragraph': 'Absatz' };
  overlay.attach({ canvas: document.querySelector('#overlay-example-canvas') });
  overlay.setDocument({ document: model, options: { describe: (node) => ({ label: names[node.type] || node.type }) } });
  overlay.setActions({ actions: [{ id: 'duplicate', label: 'Duplizieren' }, { id: 'remove', label: 'Löschen' }] });
  overlay.addEventListener('sf-editor-overlay-select', (event) => { status.textContent = event.detail.node_id ? `Ausgewählter Knoten: ${event.detail.node_id}.` : 'Auswahl aufgehoben.'; });
  overlay.addEventListener('sf-editor-overlay-apply', (event) => { status.textContent = `Aktion ${event.detail.action} für Knoten ${event.detail.ids[0]}. Die Anwendung führt die Änderung aus.`; });
  overlay.addEventListener('sf-editor-overlay-insert', (event) => { status.textContent = `Einfügen in „${event.detail.slot}“ an Position ${event.detail.index + 1}.`; });
};

initializeOverlayExample();
