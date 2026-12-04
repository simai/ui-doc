// Le canevas contient le HTML produit par SF.Composition.render pour ce Document. La surcouche affiche les outils de l’éditeur au-dessus de ce contenu sans le modifier.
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
      { id: 'title', type: 'content.heading', data: { level: 3, content: text('À propos') } },
      { id: 'about', type: 'content.paragraph', data: { content: text('Nous créons des outils pour les sites web.') } },
    ] } },
  };
  const names = { 'layout.section': 'Section', 'content.heading': 'Titre', 'content.paragraph': 'Paragraphe' };
  overlay.attach({ canvas: document.querySelector('#overlay-example-canvas') });
  overlay.setDocument({ document: model, options: { describe: (node) => ({ label: names[node.type] || node.type }) } });
  overlay.setActions({ actions: [{ id: 'duplicate', label: 'Dupliquer' }, { id: 'remove', label: 'Supprimer' }] });
  overlay.addEventListener('sf-editor-overlay-select', (event) => { status.textContent = event.detail.node_id ? `Nœud sélectionné ${event.detail.node_id}.` : 'Sélection effacée.'; });
  overlay.addEventListener('sf-editor-overlay-apply', (event) => { status.textContent = `Action ${event.detail.action} pour le nœud ${event.detail.ids[0]}. L’application effectue la modification.`; });
  overlay.addEventListener('sf-editor-overlay-insert', (event) => { status.textContent = `Insertion dans « ${event.detail.slot} », position ${event.detail.index + 1}.`; });
};

initializeOverlayExample();
