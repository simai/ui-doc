// 覆盖层在 SF.Composition.render 生成的 HTML 上方显示编辑工具，保留原有画布。
const initializeOverlayExample = async () => {
  await customElements.whenDefined('sf-editor-overlay');
  document.documentElement.lang = 'zh-Hans';
  SF.language.register('sf-editor-overlay', 'zh-Hans', {
    "cancelled": "已取消移动。",
    "dropped": "已移动“{label}”。{place}。",
    "editing": "正在编辑“{label}”。按 Enter 保存，按 Escape 取消。",
    "insert": "插入",
    "insert-after": "在“{label}”后插入",
    "insert-at": "插入到“{slot}”的第 {index} 个位置",
    "more": "更多",
    "picked": "正在移动“{label}”。用方向键选择位置，按 Enter 放下，按 Escape 取消。",
    "position": "第 {index} 项，共 {total} 项",
    "selected": "已选择“{label}”",
    "toolbar": "操作",
    "tree": "页面结构"
  });
  const overlay = document.querySelector('#overlay-example');
  const status = document.querySelector('#overlay-example-status');
  if (!overlay || overlay.dataset.exampleReady === 'true') return;
  overlay.dataset.exampleReady = 'true';
  const text = (value) => [{ type: 'text', value }];
  const model = {
    schema: 'simai.composition.document',
    schema_version: 1,
    id: 'overlay-example',
    profile: 'ui-layout',
    root: { id: 'page', type: 'layout.section', slots: { default: [
      { id: 'title', type: 'content.heading', data: { level: 3, content: text('关于我们') } },
      { id: 'about', type: 'content.paragraph', data: { content: text('我们为网站开发工具。') } },
    ] } },
  };
  const names = { 'layout.section': '区段', 'content.heading': '标题', 'content.paragraph': '段落' };
  overlay.attach({ canvas: document.querySelector('#overlay-example-canvas') });
  overlay.setDocument({ document: model, options: { describe: (node) => ({ label: names[node.type] || node.type }) } });
  overlay.setActions({ actions: [{ id: 'duplicate', label: '创建副本' }, { id: 'remove', label: '删除' }] });
  overlay.addEventListener('sf-editor-overlay-select', (event) => { status.textContent = event.detail.node_id ? `已选择节点 ${event.detail.node_id}。` : '已取消选择。'; });
  overlay.addEventListener('sf-editor-overlay-apply', (event) => { status.textContent = `应用对节点 ${event.detail.ids[0]} 执行操作：${event.detail.action}。`; });
  overlay.addEventListener('sf-editor-overlay-insert', (event) => { status.textContent = `插入到“${event.detail.slot}”的第 ${event.detail.index + 1} 个位置。`; });
};

initializeOverlayExample();
