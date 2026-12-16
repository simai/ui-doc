// 제목에는 기울임꼴만 허용합니다. 페이지에서 모델을 보관합니다.
const initializeInlineOptions = async () => {
  await customElements.whenDefined('sf-editor-inline');
  const canvas = document.querySelector('#inline-options-canvas');
  const status = document.querySelector('#inline-options-status');
  const editor = document.querySelector('#inline-options-editor');
  if (!canvas || canvas.dataset.exampleReady === 'true') return;
  canvas.dataset.exampleReady = 'true';
  let content = [
    {type: 'text', value: ''},
    {type: 'text', value: '겨울', marks: ['em']},
    {type: 'text', value: ' 신발 할인 판매'},
  ];
  canvas.addEventListener('dblclick', (event) => {
    const element = event.target.closest('[data-sf-composition-id="title"]');
    if (!element || element.hasAttribute('data-sf-inline-editing')) return;
    event.preventDefault();
    editor.edit({element, options: {content, nodeId: 'title', label: '제목', marks: ['em'], links: false}});
  });
  canvas.addEventListener('sf-editor-inline-change', (event) => {
    content = event.detail.content;
    canvas.querySelector('[data-sf-composition-id="title"]').replaceChildren(SF.InlineEditor.renderInlineDom(document, content));
    status.textContent = '제목이 저장되었습니다.';
  });
  canvas.addEventListener('sf-editor-inline-cancel', () => { status.textContent = '편집이 취소되었습니다.'; });
};

initializeInlineOptions();
