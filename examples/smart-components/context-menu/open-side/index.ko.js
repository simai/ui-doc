// 네 개의 버튼이 같은 메뉴를 사용하며 각각 toggleFor()로 지정한 방향에 엽니다.
document.querySelectorAll('[data-context-menu-demo="open-side"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const menu = demo.querySelector('sf-menu-context');
  menu.entries = [
    {id: 'open', text: '주문 열기', icon: 'open_in_new'},
    {id: 'print', text: '인쇄', icon: 'print', shortcut: 'Ctrl+P'},
    {type: 'separator'},
    {id: 'cancel', text: '주문 취소', icon: 'block', danger: true},
  ];
  demo.querySelectorAll('[data-side]').forEach((anchor) => {
    anchor.addEventListener('click', () => menu.toggleFor({anchor, options: {side: anchor.dataset.side}}));
  });
});
