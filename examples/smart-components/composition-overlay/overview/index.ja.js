// キャンバスには SF.Composition.render がこの Document から生成した HTML を表示します。オーバーレイは編集用 UI を重ね、元の HTML を変更しません。
const initializeOverlayExample = async () => {
  await customElements.whenDefined('sf-editor-overlay');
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
      { id: 'title', type: 'content.heading', data: { level: 3, content: text('会社情報') } },
      { id: 'about', type: 'content.paragraph', data: { content: text('サイト制作用のツールを開発しています。') } },
    ] } },
  };
  const names = { 'layout.section': 'セクション', 'content.heading': '見出し', 'content.paragraph': '段落' };
  overlay.attach({ canvas: document.querySelector('#overlay-example-canvas') });
  overlay.setDocument({ document: model, options: { describe: (node) => ({ label: names[node.type] || node.type }) } });
  overlay.setActions({ actions: [{ id: 'duplicate', label: '複製' }, { id: 'remove', label: '削除' }] });
  overlay.addEventListener('sf-editor-overlay-select', (event) => { status.textContent = event.detail.node_id ? `選択中のノード：${event.detail.node_id}` : '選択を解除しました。'; });
  overlay.addEventListener('sf-editor-overlay-apply', (event) => { status.textContent = `ノード「${event.detail.ids[0]}」への操作「${event.detail.action}」を受け取りました。変更はアプリ側で実行します。`; });
  overlay.addEventListener('sf-editor-overlay-insert', (event) => { status.textContent = `スロット「${event.detail.slot}」の ${event.detail.index + 1} 番目に挿入します。`; });
};

initializeOverlayExample();
