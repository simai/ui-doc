// 1つのメニュー、4つのボタン：各ボタンはtoggleFor()で独自の側面に開きます。
document.querySelectorAll('[data-context-menu-demo="open-side"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const menu = demo.querySelector('sf-menu-context');
  menu.entries = [
    {id: 'open', text: '注文を開く', icon: 'open_in_new'},
    {id: 'print', text: '印刷', icon: 'print', shortcut: 'Ctrl+P'},
    {type: 'separator'},
    {id: 'cancel', text: '注文のキャンセル', icon: 'block', danger: true},
  ];
  demo.querySelectorAll('[data-side]').forEach((anchor) => {
    anchor.addEventListener('click', () => menu.toggleFor({anchor, options: {side: anchor.dataset.side}}));
  });
});
