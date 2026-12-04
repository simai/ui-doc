// قائمة واحدة ، أربعة أزرار: يفتح كل منها على جانبه الخاص مع toggleFor().
document.querySelectorAll('[data-context-menu-demo="open-side"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const menu = demo.querySelector('sf-menu-context');
  menu.entries = [
    {id: 'open', text: 'فتح النظام', icon: 'open_in_new'},
    {id: 'print', text: 'طباعة', icon: 'print', shortcut: 'Ctrl+P'},
    {type: 'separator'},
    {id: 'cancel', text: 'إلغاء الطلب', icon: 'block', danger: true},
  ];
  demo.querySelectorAll('[data-side]').forEach((anchor) => {
    anchor.addEventListener('click', () => menu.toggleFor({anchor, options: {side: anchor.dataset.side}}));
  });
});
