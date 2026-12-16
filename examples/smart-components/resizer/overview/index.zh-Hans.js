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

const log = document.querySelector('#resizer-log');
document.querySelector('#resizer-overview').addEventListener('sf-resizer-resize', (event) => {
  const {width, phase} = event.detail;
  if (phase !== 'move') log.textContent = `${phase === 'reset' ? '已恢复宽度' : '新宽度'}：${Math.round(width)} px`;
});
