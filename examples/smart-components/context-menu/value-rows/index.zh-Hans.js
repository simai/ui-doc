// 混合菜单同时提供两条命令和两个可以直接修改的设置项。
document.querySelectorAll('[data-context-menu-demo="value-rows"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const anchor = demo.querySelector('[data-menu-anchor]');
  const menu = demo.querySelector('sf-menu-context');
  menu.entries = [
    {id: 'print', text: '打印', icon: 'print', shortcut: 'Ctrl+P'},
    {id: 'export', text: '下载 PDF', icon: 'download'},
    {type: 'separator'},
    {type: 'switch', id: 'wrap', text: '自动换行', icon: 'wrap_text', value: true},
    {type: 'range', id: 'zoom', text: '缩放', icon: 'zoom_in', value: 100, min: 50, max: 200, step: 10, unit: '%'},
  ];
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
});
