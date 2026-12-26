customElements.whenDefined('sf-resizer').then(() => {
  document.documentElement.lang = 'zh-Hans';
  SF.language.register('sf-resizer', 'zh-Hans', {
    "hint": "拖动或按方向键调整宽度，双击可恢复原宽度。",
    "label": "调整宽度",
    "value": "{n}%",
    "width": "{n} 像素",
    "folded": "已折叠",
    "show": "显示"
  });
});

const log = document.querySelector('#resizer-fold-log');
document.querySelector('#resizer-fold').addEventListener('sf-resizer-resize', (event) => {
  const {width, phase} = event.detail;
  if (phase === 'move') return;
  log.textContent = width === 0 ? '菜单已折叠' : `菜单宽度：${Math.round(width)} px`;
});
