// 段落内的键帽和徽标各占一个光标位置。
const initializeInlineComponents = async () => {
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
  const canvas = document.querySelector('#inline-components-canvas');
  const status = document.querySelector('#inline-components-status');
  const editor = document.querySelector('#inline-components-editor');
  if (!canvas || canvas.dataset.exampleReady === 'true') return;
  canvas.dataset.exampleReady = 'true';
  const paragraph = canvas.querySelector('[data-sf-composition-id="hint"]');
  let content = [
    {type: 'text', value: '按 '},
    {type: 'component', name: 'kbd', props: {text: 'Ctrl+S'}},
    {type: 'text', value: '，即可保存草稿。“'},
    {type: 'component', name: 'badge', props: {text: '新品', scheme: 'primary', size: '1/2'}},
    {type: 'text', value: '”栏目将于明天出现在菜单中。'},
  ];
  paragraph.replaceChildren(SF.InlineEditor.renderInlineDom(document, content));
  canvas.addEventListener('dblclick', (event) => {
    if (!event.target.closest('[data-sf-composition-id="hint"]') || paragraph.hasAttribute('data-sf-inline-editing')) return;
    event.preventDefault();
    editor.edit({element: paragraph, options: {content, nodeId: 'hint', label: '提示'}});
  });
  canvas.addEventListener('sf-editor-inline-change', (event) => {
    content = event.detail.content;
    paragraph.replaceChildren(SF.InlineEditor.renderInlineDom(document, content));
    status.textContent = `文本中的组件数：${content.filter((part) => part.type === 'component').length}。`;
  });
};

initializeInlineComponents();
