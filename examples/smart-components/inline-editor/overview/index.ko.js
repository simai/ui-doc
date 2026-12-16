// 인라인 편집기는 content 모델을 반환합니다. 페이지에서 모델을 저장하고
// 변경이 확정될 때마다 단락을 다시 렌더링합니다.
const initializeInlineExample = async () => {
  await customElements.whenDefined('sf-editor-inline');
  const canvas = document.querySelector('#inline-example-canvas');
  const status = document.querySelector('#inline-example-status');
  if (!canvas || canvas.dataset.exampleReady === 'true') return;
  canvas.dataset.exampleReady = 'true';
  const editor = document.querySelector('sf-editor-inline');
  let content = [
    { type: 'text', value: '3,000 RUB 이상 주문 시 시내 배송은 ' },
    { type: 'text', value: '무료', marks: ['strong'] },
    { type: 'text', value: '입니다.' },
  ];
  canvas.addEventListener('dblclick', (event) => {
    const element = event.target.closest('[data-sf-composition-id="note"]');
    if (!element || element.hasAttribute('data-sf-inline-editing')) return;
    event.preventDefault();
    editor.edit({element, options: { content, nodeId: 'note', label: '배송 조건' }});
  });
  canvas.addEventListener('sf-editor-inline-change', (event) => {
    content = event.detail.content;
    const paragraph = canvas.querySelector('[data-sf-composition-id="note"]');
    paragraph.replaceChildren(SF.InlineEditor.renderInlineDom(document, content));
    status.textContent = `저장됨: ${JSON.stringify(content)}`;
  });
  canvas.addEventListener('sf-editor-inline-cancel', () => { status.textContent = '편집이 취소되었습니다.'; });
};

initializeInlineExample();
