// インラインエディタはコンテンツモデルを返します。HTMLは一切返しません。ここではページはモデルを保持し、各コミット後に段落をそのモデルから再描画します。
const initializeInlineExample = async () => {
  await customElements.whenDefined('sf-editor-inline');
  const canvas = document.querySelector('#inline-example-canvas');
  const status = document.querySelector('#inline-example-status');
  if (!canvas || canvas.dataset.exampleReady === 'true') return;
  canvas.dataset.exampleReady = 'true';
  const editor = document.querySelector('sf-editor-inline');
  let content = [
    { type: 'text', value: '市内への配送料は、3,000 円以上のご注文で' },
    { type: 'text', value: '無料', marks: ['strong'] },
    { type: 'text', value: 'になります。' },
  ];
  canvas.addEventListener('dblclick', (event) => {
    const element = event.target.closest('[data-sf-composition-id="note"]');
    if (!element || element.hasAttribute('data-sf-inline-editing')) return;
    event.preventDefault();
    editor.edit({element, options: { content, nodeId: 'note', label: '配送条件' }});
  });
  canvas.addEventListener('sf-editor-inline-change', (event) => {
    content = event.detail.content;
    const paragraph = canvas.querySelector('[data-sf-composition-id="note"]');
    paragraph.replaceChildren(SF.InlineEditor.renderInlineDom(document, content));
    status.textContent = `保存しました：${JSON.stringify(content)}`;
  });
  canvas.addEventListener('sf-editor-inline-cancel', () => { status.textContent = '編集を取り消しました。'; });
};

initializeInlineExample();
