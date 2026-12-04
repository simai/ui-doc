// 行内编辑器返回内容模型。每次提交后，页面保存模型并重新渲染段落。
const initializeInlineExample = async () => {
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
  const canvas = document.querySelector('#inline-example-canvas');
  const status = document.querySelector('#inline-example-status');
  if (!canvas || canvas.dataset.exampleReady === 'true') return;
  canvas.dataset.exampleReady = 'true';
  const editor = document.querySelector('sf-editor-inline');
  let content = [
    { type: 'text', value: '同城配送' },
    { type: 'text', value: '免运费', marks: ['strong'] },
    { type: 'text', value: '（订单满 ¥300）。' },
  ];
  canvas.addEventListener('dblclick', (event) => {
    const element = event.target.closest('[data-sf-composition-id="note"]');
    if (!element || element.hasAttribute('data-sf-inline-editing')) return;
    event.preventDefault();
    editor.edit({element, options: { content, nodeId: 'note', label: '配送条款' }});
  });
  canvas.addEventListener('sf-editor-inline-change', (event) => {
    content = event.detail.content;
    const paragraph = canvas.querySelector('[data-sf-composition-id="note"]');
    paragraph.replaceChildren(SF.InlineEditor.renderInlineDom(document, content));
    status.textContent = `已保存：${JSON.stringify(content)}`;
  });
  canvas.addEventListener('sf-editor-inline-cancel', () => { status.textContent = '已取消编辑。'; });
};

initializeInlineExample();
