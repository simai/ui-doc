// Le titre autorise uniquement l’italique et exclut les liens. La page conserve le modèle.
const initializeInlineOptions = async () => {
  await customElements.whenDefined('sf-editor-inline');
  const canvas = document.querySelector('#inline-options-canvas');
  const status = document.querySelector('#inline-options-status');
  const editor = document.querySelector('#inline-options-editor');
  if (!canvas || canvas.dataset.exampleReady === 'true') return;
  canvas.dataset.exampleReady = 'true';
  let content = [
    {type: 'text', value: 'Soldes sur les '},
    {type: 'text', value: 'chaussures', marks: ['em']},
    {type: 'text', value: ' d’hiver'},
  ];
  canvas.addEventListener('dblclick', (event) => {
    const element = event.target.closest('[data-sf-composition-id="title"]');
    if (!element || element.hasAttribute('data-sf-inline-editing')) return;
    event.preventDefault();
    editor.edit({element, options: {content, nodeId: 'title', label: 'Titre', marks: ['em'], links: false}});
  });
  canvas.addEventListener('sf-editor-inline-change', (event) => {
    content = event.detail.content;
    canvas.querySelector('[data-sf-composition-id="title"]').replaceChildren(SF.InlineEditor.renderInlineDom(document, content));
    status.textContent = 'Titre enregistré.';
  });
  canvas.addEventListener('sf-editor-inline-cancel', () => { status.textContent = 'Modification annulée.'; });
};

initializeInlineOptions();
