// キー表示とバッジは、それぞれカーソル位置一つ分として扱います。
const initializeInlineComponents = async () => {
  await customElements.whenDefined('sf-editor-inline');
  const canvas = document.querySelector('#inline-components-canvas');
  const status = document.querySelector('#inline-components-status');
  const editor = document.querySelector('#inline-components-editor');
  if (!canvas || canvas.dataset.exampleReady === 'true') return;
  canvas.dataset.exampleReady = 'true';
  const paragraph = canvas.querySelector('[data-sf-composition-id="hint"]');
  let content = [
    {type: 'text', value: ''},
    {type: 'component', name: 'kbd', props: {text: 'Ctrl+S'}},
    {type: 'text', value: ' を押して下書きを保存します。'},
    {type: 'component', name: 'badge', props: {text: '新規', scheme: 'primary', size: '1/2'}},
    {type: 'text', value: ' セクションは明日メニューに表示されます。'},
  ];
  paragraph.replaceChildren(SF.InlineEditor.renderInlineDom(document, content));
  canvas.addEventListener('dblclick', (event) => {
    if (!event.target.closest('[data-sf-composition-id="hint"]') || paragraph.hasAttribute('data-sf-inline-editing')) return;
    event.preventDefault();
    editor.edit({element: paragraph, options: {content, nodeId: 'hint', label: 'ヒント'}});
  });
  canvas.addEventListener('sf-editor-inline-change', (event) => {
    content = event.detail.content;
    paragraph.replaceChildren(SF.InlineEditor.renderInlineDom(document, content));
    status.textContent = `本文中のコンポーネント数：${content.filter((part) => part.type === 'component').length}.`;
  });
};

initializeInlineComponents();
