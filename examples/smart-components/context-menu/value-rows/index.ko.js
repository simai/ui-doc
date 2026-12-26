// 혼합 메뉴입니다. 명령 두 개와 메뉴 안에서 값을 바꾸는 설정 행 두 개를 표시합니다.
document.querySelectorAll('[data-context-menu-demo="value-rows"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const anchor = demo.querySelector('[data-menu-anchor]');
  const menu = demo.querySelector('sf-menu-context');
  menu.entries = [
    {id: 'print', text: '인쇄', icon: 'print', shortcut: 'Ctrl+P'},
    {id: 'export', text: '다운로드 PDF', icon: 'download'},
    {type: 'separator'},
    {type: 'switch', id: 'wrap', text: '줄을 이동합니다.', icon: 'wrap_text', value: true},
    {type: 'range', id: 'zoom', text: '확대/축소', icon: 'zoom_in', value: 100, min: 50, max: 200, step: 10, unit: '%'},
  ];
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
});
