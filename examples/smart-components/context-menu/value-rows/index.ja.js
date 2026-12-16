// 混合メニュー：2つのコマンドと2つの設定行が場所を変更します。
document.querySelectorAll('[data-context-menu-demo="value-rows"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const anchor = demo.querySelector('[data-menu-anchor]');
  const menu = demo.querySelector('sf-menu-context');
  menu.entries = [
    {id: 'print', text: '印刷', icon: 'print', shortcut: 'Ctrl+P'},
    {id: 'export', text: 'ダウンロード PDF', icon: 'download'},
    {type: 'separator'},
    {type: 'switch', id: 'wrap', text: '行の移動', icon: 'wrap_text', value: true},
    {type: 'range', id: 'zoom', text: 'スケール', icon: 'zoom_in', value: 100, min: 50, max: 200, step: 10, unit: '%'},
  ];
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
});
