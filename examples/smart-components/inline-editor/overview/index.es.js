// El editor en línea devuelve el modelo de contenido, nunca HTMLAquí la página guarda el modelo y vuelve a dibujar el párrafo después de cada confirmación.
const initializeInlineExample = async () => {
  await customElements.whenDefined('sf-editor-inline');
  const canvas = document.querySelector('#inline-example-canvas');
  const status = document.querySelector('#inline-example-status');
  if (!canvas || canvas.dataset.exampleReady === 'true') return;
  canvas.dataset.exampleReady = 'true';
  const editor = document.querySelector('sf-editor-inline');
  let content = [
    { type: 'text', value: 'Entrega en la ciudad — ' },
    { type: 'text', value: 'gratis', marks: ['strong'] },
    { type: 'text', value: ' a partir de 3000 RUB.' },
  ];
  canvas.addEventListener('dblclick', (event) => {
    const element = event.target.closest('[data-sf-composition-id="note"]');
    if (!element || element.hasAttribute('data-sf-inline-editing')) return;
    event.preventDefault();
    editor.edit({element, options: { content, nodeId: 'note', label: 'Condiciones de entrega' }});
  });
  canvas.addEventListener('sf-editor-inline-change', (event) => {
    content = event.detail.content;
    const paragraph = canvas.querySelector('[data-sf-composition-id="note"]');
    paragraph.replaceChildren(SF.InlineEditor.renderInlineDom(document, content));
    status.textContent = `Guardado: ${JSON.stringify(content)}`;
  });
  canvas.addEventListener('sf-editor-inline-cancel', () => { status.textContent = 'Revisión cancelada.'; });
};

initializeInlineExample();
