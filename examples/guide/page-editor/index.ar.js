// محرّر صفحة بسيط. يحتفظ المضيف بالمستند، وتبلّغه مكوّنات الإطار
// بما يطلبه المستخدم. يُتحقّق من كل تغيير قبل إعادة رسم مساحة التحرير.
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
    { id: 'title', type: 'content.heading', data: { level: 2, content: text('تخفيضات الربيع') } },
    { id: 'intro', type: 'content.paragraph', data: { content: text('انقر مرتين على النصّ لتحريره.') } },
    { id: 'terms', type: 'content.paragraph', data: { content: text('اسحب الكتلة من تسمية إطارها، أو حدّدها في الشجرة واضغط على مفتاح المسافة.') } },
  ] } },
};
const names = { 'layout.section': 'قسم', 'content.heading': 'عنوان', 'content.paragraph': 'فقرة' };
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
    ? { id: `heading-${created}`, type, data: { level: 2, content: text('عنوان جديد') } }
    : { id: `paragraph-${created}`, type: 'content.paragraph', data: { content: text('فقرة جديدة') } };
};

async function draw() {
  const result = await SF.Composition.render(model);
  canvas.innerHTML = result.html;
  overlay.setDocument({ document: model, options: { describe: (node) => ({ label: `${names[node.type] || node.type} · ${node.id}` }) } });
  output.textContent = JSON.stringify(model, null, 2);
}

// يطبّق المضيف التغيير على نسخة، ويعتمدها بعد التحقّق من صحّة المستند الناتج.
async function change(message, apply) {
  const next = structuredClone(model);
  apply(next);
  if (!SF.Composition.validate(next).valid) {
    status.textContent = 'رُفض التغيير لتعذّر التحقّق من صحّة المستند.';
    return;
  }
  model = next;
  await draw();
  status.textContent = message;
}

overlay.addEventListener('sf-editor-overlay-insert', (event) => {
  const { parent_id: parent, slot, index, item } = event.detail;
  change('أُضيفت الكتلة.', (next) => find(next.root, parent).slots[slot].splice(index, 0, newNode(item || 'content.paragraph')));
});
overlay.addEventListener('sf-editor-overlay-move', (event) => {
  const { node_id: id, parent_id: parent, slot, index } = event.detail;
  change('نُقلت الكتلة.', (next) => {
    const node = find(next.root, id);
    detach(next.root, node);
    find(next.root, parent).slots[slot].splice(index, 0, node);
  });
});
overlay.addEventListener('sf-editor-overlay-apply', (event) => {
  const [id] = event.detail.ids;
  if (id === model.root.id) {
    status.textContent = 'لا يمكن حذف القسم الجذري.';
    return;
  }
  change('حُذفت الكتلة.', (next) => detach(next.root, find(next.root, id)));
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
  change('حُفظ النص.', (next) => { find(next.root, id).data.content = content; });
});

(async () => {
  // تستخدم واجهة المحرّر مكوّنات ذكية يحمّلها Loader
  // عند العثور على وسومها في هذه الصفحة.
  await Promise.all(['sf-sortable', 'sf-editor-overlay', 'sf-editor-inline'].map((tag) => customElements.whenDefined(tag)));
  overlay.attach({ canvas });
  overlay.setActions({ actions: [{ id: 'remove', label: 'إزالة' }] });
  overlay.setDropFilter({ filter: (place) => place.parent_id === 'page' });
  await draw();
  status.textContent = 'المحرّر جاهز. حدّد كتلة أو اسحبها من المكتبة، أو انقر مرتين على النصّ لتحريره.';
})().catch((error) => { status.textContent = `تعذّر تحميل المحرّر: ${error.message}`; });
