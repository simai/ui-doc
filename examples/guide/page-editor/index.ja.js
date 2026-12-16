// この最小構成のページエディターでは、ホストが Document を管理し、Framework のコンポーネントが編集の意図を通知します。変更を検証してからキャンバスを再描画します。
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
    { id: 'title', type: 'content.heading', data: { level: 2, content: text('春のセール') } },
    { id: 'intro', type: 'content.paragraph', data: { content: text('テキストをダブルクリックして編集します。') } },
    { id: 'terms', type: 'content.paragraph', data: { content: text('枠のラベルをつかんでブロックをドラッグするか、ツリーで選んでスペースキーを押してください。') } },
  ] } },
};
const names = { 'layout.section': 'セクション', 'content.heading': '見出し', 'content.paragraph': '段落' };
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
    ? { id: `heading-${created}`, type, data: { level: 2, content: text('新しい見出し') } }
    : { id: `paragraph-${created}`, type: 'content.paragraph', data: { content: text('新しい段落') } };
};

async function draw() {
  const result = await SF.Composition.render(model);
  canvas.innerHTML = result.html;
  overlay.setDocument({ document: model, options: { describe: (node) => ({ label: `${names[node.type] || node.type} · ${node.id}` }) } });
  output.textContent = JSON.stringify(model, null, 2);
}

// ホストはコピーに変更を適用し、Document の検証に成功した場合にのみ保存します。
async function change(message, apply) {
  const next = structuredClone(model);
  apply(next);
  if (!SF.Composition.validate(next).valid) {
    status.textContent = 'Document が検証に失敗したため、変更を適用できませんでした。';
    return;
  }
  model = next;
  await draw();
  status.textContent = message;
}

overlay.addEventListener('sf-editor-overlay-insert', (event) => {
  const { parent_id: parent, slot, index, item } = event.detail;
  change('ブロックを追加しました。', (next) => find(next.root, parent).slots[slot].splice(index, 0, newNode(item || 'content.paragraph')));
});
overlay.addEventListener('sf-editor-overlay-move', (event) => {
  const { node_id: id, parent_id: parent, slot, index } = event.detail;
  change('ブロックを移動しました。', (next) => {
    const node = find(next.root, id);
    detach(next.root, node);
    find(next.root, parent).slots[slot].splice(index, 0, node);
  });
});
overlay.addEventListener('sf-editor-overlay-apply', (event) => {
  const [id] = event.detail.ids;
  if (id === model.root.id) {
    status.textContent = 'ルートのセクションは削除できません。';
    return;
  }
  change('ブロックを削除しました。', (next) => detach(next.root, find(next.root, id)));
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
  change('テキストを保存しました。', (next) => { find(next.root, id).data.content = content; });
});

(async () => {
  // エディターの UI はスマートコンポーネントです。ページ内のタグを検出した Loader が読み込みます。
  await Promise.all(['sf-sortable', 'sf-editor-overlay', 'sf-editor-inline'].map((tag) => customElements.whenDefined(tag)));
  overlay.attach({ canvas });
  overlay.setActions({ actions: [{ id: 'remove', label: '削除' }] });
  overlay.setDropFilter({ filter: (place) => place.parent_id === 'page' });
  await draw();
  status.textContent = '編集できます。ブロックを選ぶか、ライブラリからドラッグするか、テキストをダブルクリックしてください。';
})().catch((error) => { status.textContent = `エディターを読み込めませんでした： ${error.message}`; });
