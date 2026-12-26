// 这个简易页面编辑器由宿主管理 Document，框架组件只报告用户希望执行的操作。
// 每次修改都要先通过校验，才能重新绘制画布。
const status = document.querySelector('#editor-status');
const canvas = document.querySelector('#editor-canvas');
const overlay = document.querySelector('#editor-overlay');
const output = document.querySelector('#editor-document');
const text = (value) => [{ type: 'text', value }];
let created = 0;
let model = {
  schema: 'simai.composition.document',
  schema_version: 1,
  id: 'editor-demo',
  profile: 'ui-layout',
  root: { id: 'page', type: 'layout.section', slots: { default: [
    { id: 'title', type: 'content.heading', data: { level: 2, content: text('春季促销') } },
    { id: 'intro', type: 'content.paragraph', data: { content: text('双击文字即可编辑。') } },
    { id: 'terms', type: 'content.paragraph', data: { content: text('拖动边框标签可移动内容块，也可在树中选中内容块后按空格键。') } },
  ] } },
};
const names = { 'layout.section': '区段', 'content.heading': '标题', 'content.paragraph': '段落' };
const find = (node, id) => (node.id === id ? node : Object.values(node.slots || {}).flat().map((child) => find(child, id)).find(Boolean));
const detach = (node, target) => {
  for (const children of Object.values(node.slots || {})) {
    const index = children.indexOf(target);
    if (index >= 0) children.splice(index, 1);
    children.forEach((child) => detach(child, target));
  }
};
const newNode = (type) => {
  created += 1;
  return type === 'content.heading'
    ? { id: `heading-${created}`, type, data: { level: 2, content: text('新标题') } }
    : { id: `paragraph-${created}`, type: 'content.paragraph', data: { content: text('新段落') } };
};

async function draw() {
  const result = await SF.Composition.render(model);
  canvas.innerHTML = result.html;
  overlay.setDocument({ document: model, options: { describe: (node) => ({ label: `${names[node.type] || node.type} · ${node.id}` }) } });
  output.textContent = JSON.stringify(model, null, 2);
}

// 宿主先修改副本，只有 Document 仍然有效时才保留修改。
async function change(message, apply) {
  const next = structuredClone(model);
  apply(next);
  if (!SF.Composition.validate(next).valid) {
    status.textContent = '已拒绝更改：Document 未通过校验。';
    return;
  }
  model = next;
  await draw();
  status.textContent = message;
}

overlay.addEventListener('sf-editor-overlay-insert', (event) => {
  const { parent_id: parent, slot, index, item } = event.detail;
  change('已添加内容块。', (next) => find(next.root, parent).slots[slot].splice(index, 0, newNode(item || 'content.paragraph')));
});
overlay.addEventListener('sf-editor-overlay-move', (event) => {
  const { node_id: id, parent_id: parent, slot, index } = event.detail;
  change('已移动内容块。', (next) => {
    const node = find(next.root, id);
    detach(next.root, node);
    find(next.root, parent).slots[slot].splice(index, 0, node);
  });
});
overlay.addEventListener('sf-editor-overlay-apply', (event) => {
  const [id] = event.detail.ids;
  if (id === model.root.id) {
    status.textContent = '无法删除根区段。';
    return;
  }
  change('已删除内容块。', (next) => detach(next.root, find(next.root, id)));
});
canvas.addEventListener('click', (event) => { if (event.target.closest('a')) event.preventDefault(); });
canvas.addEventListener('dblclick', (event) => {
  const element = event.target.closest('[data-sf-composition-id]');
  const node = element && find(model.root, element.getAttribute('data-sf-composition-id'));
  if (!node?.data?.content || element.hasAttribute('data-sf-inline-editing')) return;
  event.preventDefault();
  SF.Composition.startInlineEdit(element, { content: node.data.content, nodeId: node.id, label: names[node.type] });
});
canvas.addEventListener('sf-editor-inline-change', (event) => {
  const { id, content } = event.detail;
  change('已保存文字。', (next) => { find(next.root, id).data.content = content; });
});

(async () => {
  // 编辑器界面使用 Smart 组件。加载器检测到页面上的组件标签后会加载对应组件。
  await Promise.all(['sf-sortable', 'sf-editor-overlay', 'sf-editor-inline'].map((tag) => customElements.whenDefined(tag)));
  overlay.attach({ canvas });
  overlay.setActions({ actions: [{ id: 'remove', label: '删除' }] });
  overlay.setDropFilter({ filter: (place) => place.parent_id === 'page' });
  await draw();
  status.textContent = '编辑器已就绪。请选择内容块、从库中拖入内容块，或双击文字进行编辑。';
})().catch((error) => { status.textContent = `编辑器加载失败： ${error.message}`; });
