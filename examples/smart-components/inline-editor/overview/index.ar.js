// يقوم المحرر المضمن بإرجاع نموذج المحتوى ، وليس HTML أبدًا. هنا تحتفظ الصفحة بالنموذج وتعيد رسم الفقرة منه بعد كل التزام.
const initializeInlineExample = async () => {
  await customElements.whenDefined('sf-editor-inline');
  const canvas = document.querySelector('#inline-example-canvas');
  const status = document.querySelector('#inline-example-status');
  if (!canvas || canvas.dataset.exampleReady === 'true') return;
  canvas.dataset.exampleReady = 'true';
  const editor = document.querySelector('sf-editor-inline');
  let content = [
    { type: 'text', value: 'التسليم المحلي — ' },
    { type: 'text', value: 'مجانا', marks: ['strong'] },
    { type: 'text', value: ' بناء على أوامر أكثر 3000 روبل.' },
  ];
  canvas.addEventListener('dblclick', (event) => {
    const element = event.target.closest('[data-sf-composition-id="note"]');
    if (!element || element.hasAttribute('data-sf-inline-editing')) return;
    event.preventDefault();
    editor.edit({element, options: { content, nodeId: 'note', label: 'شروط التوصيل' }});
  });
  canvas.addEventListener('sf-editor-inline-change', (event) => {
    content = event.detail.content;
    const paragraph = canvas.querySelector('[data-sf-composition-id="note"]');
    paragraph.replaceChildren(SF.InlineEditor.renderInlineDom(document, content));
    status.textContent = `تمّ الحفظ: ${JSON.stringify(content)}`;
  });
  canvas.addEventListener('sf-editor-inline-cancel', () => { status.textContent = 'ألغي التحرير.'; });
};

initializeInlineExample();
