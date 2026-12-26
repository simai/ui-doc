// L’applicazione genera la pagina dal Document. Il livello di modifica sovrappone i controlli dell’editor senza cambiare il contenuto.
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
      { id: 'title', type: 'content.heading', data: { level: 3, content: text('Chi siamo') } },
      { id: 'about', type: 'content.paragraph', data: { content: text('Creiamo strumenti per i siti web.') } },
    ] } },
  };
  const names = { 'layout.section': 'Sezione', 'content.heading': 'Titolo', 'content.paragraph': 'Paragrafo' };
  overlay.attach({ canvas: document.querySelector('#overlay-example-canvas') });
  overlay.setDocument({ document: model, options: { describe: (node) => ({ label: names[node.type] || node.type }) } });
  overlay.setActions({ actions: [{ id: 'duplicate', label: 'Duplica' }, { id: 'remove', label: 'Elimina' }] });
  overlay.addEventListener('sf-editor-overlay-select', (event) => { status.textContent = event.detail.node_id ? `Nodo selezionato ${event.detail.node_id}.` : 'Selezione annullata.'; });
  overlay.addEventListener('sf-editor-overlay-apply', (event) => { status.textContent = `Azione ${event.detail.action} per il nodo ${event.detail.ids[0]}. L’applicazione esegue la modifica.`; });
  overlay.addEventListener('sf-editor-overlay-insert', (event) => { status.textContent = `Inserimento in «${event.detail.slot}», posizione ${event.detail.index + 1}.`; });
};

initializeOverlayExample();
