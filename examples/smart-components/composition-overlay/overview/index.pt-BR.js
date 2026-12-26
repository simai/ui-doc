// A área de edição contém o HTML gerado por SF.Composition.render para este Document.
// A sobreposição desenha os controles de edição sobre o HTML sem alterá-lo.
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
      { id: 'title', type: 'content.heading', data: { level: 3, content: text('Sobre a empresa') } },
      { id: 'about', type: 'content.paragraph', data: { content: text('Criamos ferramentas para sites.') } },
    ] } },
  };
  const names = { 'layout.section': 'Seção', 'content.heading': 'Título', 'content.paragraph': 'Parágrafo' };
  overlay.attach({ canvas: document.querySelector('#overlay-example-canvas') });
  overlay.setDocument({ document: model, options: { describe: (node) => ({ label: names[node.type] || node.type }) } });
  overlay.setActions({ actions: [{ id: 'duplicate', label: 'Duplicar' }, { id: 'remove', label: 'Excluir' }] });
  overlay.addEventListener('sf-editor-overlay-select', (event) => { status.textContent = event.detail.node_id ? `Nó selecionado: ${event.detail.node_id}.` : 'Seleção desfeita.'; });
  overlay.addEventListener('sf-editor-overlay-apply', (event) => { status.textContent = `Ação ${event.detail.action} para o nó ${event.detail.ids[0]}. O aplicativo aplica a alteração.`; });
  overlay.addEventListener('sf-editor-overlay-insert', (event) => { status.textContent = `Inserir em “${event.detail.slot}”, posição ${event.detail.index + 1}.`; });
};

initializeOverlayExample();
