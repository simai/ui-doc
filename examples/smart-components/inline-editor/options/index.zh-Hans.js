// 此标题只允许使用斜体，文档模型由页面保存。
const initializeInlineOptions = async () => {
  await customElements.whenDefined('sf-editor-inline');
  document.documentElement.lang = 'zh-Hans';
  SF.language.register('sf-editor-inline', 'zh-Hans', {
    "apply": "应用",
    "code": "代码",
    "editing": "正在编辑“{label}”。按 Enter 保存，按 Escape 取消。",
    "editing-block": "正在编辑“{label}”。按 Enter 创建新区块，按 Escape 取消。",
    "em": "斜体",
    "invalid": "链接地址无效",
    "link": "链接",
    "link-empty": "请输入链接地址",
    "link-hint": "输入 https://、mailto:、tel: 或站内路径（如 /about）",
    "link-long": "地址超过 {max} 个字符",
    "link-scheme": "地址须以 https://、mailto: 或 tel: 开头",
    "link-slashes": "站内地址以一个斜杠 / 开头",
    "link-spaces": "请移除地址中的空格",
    "link-start": "请输入以 https:// 开头的网址，或以 / 开头的站内路径",
    "more": "更多",
    "strong": "粗体",
    "toolbar": "文本格式",
    "unlink": "移除链接",
    "url": "链接地址"
  });
  const canvas = document.querySelector('#inline-options-canvas');
  const status = document.querySelector('#inline-options-status');
  const editor = document.querySelector('#inline-options-editor');
  if (!canvas || canvas.dataset.exampleReady === 'true') return;
  canvas.dataset.exampleReady = 'true';
  let content = [
    {type: 'text', value: '特卖：'},
    {type: 'text', value: '冬季', marks: ['em']},
    {type: 'text', value: '鞋款'},
  ];
  canvas.addEventListener('dblclick', (event) => {
    const element = event.target.closest('[data-sf-composition-id="title"]');
    if (!element || element.hasAttribute('data-sf-inline-editing')) return;
    event.preventDefault();
    editor.edit({element, options: {content, nodeId: 'title', label: '标题', marks: ['em'], links: false}});
  });
  canvas.addEventListener('sf-editor-inline-change', (event) => {
    content = event.detail.content;
    canvas.querySelector('[data-sf-composition-id="title"]').replaceChildren(SF.InlineEditor.renderInlineDom(document, content));
    status.textContent = '标题已保存。';
  });
  canvas.addEventListener('sf-editor-inline-cancel', () => { status.textContent = '已取消编辑。'; });
};

initializeInlineOptions();
