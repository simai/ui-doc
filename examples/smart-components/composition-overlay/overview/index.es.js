// El lienzo sostiene HTML producido por SF.Composition.render para este documento. La superposición dibuja el editor cromo sobre él y nunca lo cambia.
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
      { id: 'title', type: 'content.heading', data: { level: 3, content: text('Sobre la empresa') } },
      { id: 'about', type: 'content.paragraph', data: { content: text('Hacemos herramientas para sitios web.') } },
    ] } },
  };
  const names = { 'layout.section': 'Sección', 'content.heading': 'Título', 'content.paragraph': 'Párrafo' };
  overlay.attach({ canvas: document.querySelector('#overlay-example-canvas') });
  overlay.setDocument({ document: model, options: { describe: (node) => ({ label: names[node.type] || node.type }) } });
  overlay.setActions({ actions: [{ id: 'duplicate', label: 'Duplicar' }, { id: 'remove', label: 'Eliminar' }] });
  overlay.addEventListener('sf-editor-overlay-select', (event) => { status.textContent = event.detail.node_id ? `Nodo seleccionado ${event.detail.node_id}.` : 'Selección eliminada.'; });
  overlay.addEventListener('sf-editor-overlay-apply', (event) => { status.textContent = `Acción ${event.detail.action} para el nodo ${event.detail.ids[0]}. La aplicación aplica el cambio.`; });
  overlay.addEventListener('sf-editor-overlay-insert', (event) => { status.textContent = `Insertado en «${event.detail.slot}», posición ${event.detail.index + 1}.`; });
};

initializeOverlayExample();
