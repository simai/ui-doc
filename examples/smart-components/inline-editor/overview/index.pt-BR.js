// O editor devolve o modelo de conteúdo. A página guarda o modelo
// e redesenha o parágrafo a cada alteração confirmada.
const initializeInlineExample = async () => {
  await customElements.whenDefined('sf-editor-inline');
  const canvas = document.querySelector('#inline-example-canvas');
  const status = document.querySelector('#inline-example-status');
  if (!canvas || canvas.dataset.exampleReady === 'true') return;
  canvas.dataset.exampleReady = 'true';
  const editor = document.querySelector('sf-editor-inline');
  let content = [
    { type: 'text', value: 'Entrega na cidade — ' },
    { type: 'text', value: 'grátis', marks: ['strong'] },
    { type: 'text', value: ' em pedidos a partir de R$ 3.000.' },
  ];
  canvas.addEventListener('dblclick', (event) => {
    const element = event.target.closest('[data-sf-composition-id="note"]');
    if (!element || element.hasAttribute('data-sf-inline-editing')) return;
    event.preventDefault();
    editor.edit({element, options: { content, nodeId: 'note', label: 'Condições de entrega' }});
  });
  canvas.addEventListener('sf-editor-inline-change', (event) => {
    content = event.detail.content;
    const paragraph = canvas.querySelector('[data-sf-composition-id="note"]');
    paragraph.replaceChildren(SF.InlineEditor.renderInlineDom(document, content));
    status.textContent = `Salvo: ${JSON.stringify(content)}`;
  });
  canvas.addEventListener('sf-editor-inline-cancel', () => { status.textContent = 'Edição cancelada.'; });
};

initializeInlineExample();
