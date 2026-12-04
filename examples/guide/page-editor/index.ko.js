// 호스트가 Document를 관리하고 컴포넌트는 편집 의도를 전달합니다.
// 변경을 검증한 뒤에만 캔버스를 다시 그립니다.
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
    { id: 'title', type: 'content.heading', data: { level: 2, content: text('봄맞이 할인 행사') } },
    { id: 'intro', type: 'content.paragraph', data: { content: text('텍스트를 두 번 클릭해 수정하세요.') } },
    { id: 'terms', type: 'content.paragraph', data: { content: text('테두리의 레이블을 끌거나 트리에서 블록을 선택한 뒤 스페이스바를 누르세요.') } },
  ] } },
};
const names = { 'layout.section': '섹션', 'content.heading': '제목', 'content.paragraph': '문단' };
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
    ? { id: `heading-${created}`, type, data: { level: 2, content: text('새 제목') } }
    : { id: `paragraph-${created}`, type: 'content.paragraph', data: { content: text('새 문단') } };
};

async function draw() {
  const result = await SF.Composition.render(model);
  canvas.innerHTML = result.html;
  overlay.setDocument({ document: model, options: { describe: (node) => ({ label: `${names[node.type] || node.type} · ${node.id}` }) } });
  output.textContent = JSON.stringify(model, null, 2);
}

// 사본에 변경을 적용하고 Document가 유효할 때만 저장합니다.
async function change(message, apply) {
  const next = structuredClone(model);
  apply(next);
  if (!SF.Composition.validate(next).valid) {
    status.textContent = 'Document 검증에 실패해 변경 사항을 적용하지 않았습니다.';
    return;
  }
  model = next;
  await draw();
  status.textContent = message;
}

overlay.addEventListener('sf-editor-overlay-insert', (event) => {
  const { parent_id: parent, slot, index, item } = event.detail;
  change('블록을 추가했습니다.', (next) => find(next.root, parent).slots[slot].splice(index, 0, newNode(item || 'content.paragraph')));
});
overlay.addEventListener('sf-editor-overlay-move', (event) => {
  const { node_id: id, parent_id: parent, slot, index } = event.detail;
  change('블록을 이동했습니다.', (next) => {
    const node = find(next.root, id);
    detach(next.root, node);
    find(next.root, parent).slots[slot].splice(index, 0, node);
  });
});
overlay.addEventListener('sf-editor-overlay-apply', (event) => {
  const [id] = event.detail.ids;
  if (id === model.root.id) {
    status.textContent = '루트 섹션은 삭제할 수 없습니다.';
    return;
  }
  change('블록을 삭제했습니다.', (next) => detach(next.root, find(next.root, id)));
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
  change('텍스트를 저장했습니다.', (next) => { find(next.root, id).data.content = content; });
});

(async () => {
  // Loader는 페이지의 태그를 보고 편집용 스마트 컴포넌트를 불러옵니다.
  await Promise.all(['sf-sortable', 'sf-editor-overlay', 'sf-editor-inline'].map((tag) => customElements.whenDefined(tag)));
  overlay.attach({ canvas });
  overlay.setActions({ actions: [{ id: 'remove', label: '삭제' }] });
  overlay.setDropFilter({ filter: (place) => place.parent_id === 'page' });
  await draw();
  status.textContent = '편집할 준비가 되었습니다. 블록을 선택하거나 라이브러리에서 끌어오세요. 텍스트는 두 번 클릭해 수정할 수 있습니다.';
})().catch((error) => { status.textContent = `편집기를 불러오지 못했습니다: ${error.message}`; });
