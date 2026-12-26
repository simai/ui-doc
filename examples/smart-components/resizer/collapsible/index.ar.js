const log = document.querySelector('#resizer-fold-log');
document.querySelector('#resizer-fold').addEventListener('sf-resizer-resize', (event) => {
  const {width, phase} = event.detail;
  if (phase === 'move') return;
  log.textContent = width === 0 ? 'انهارت القائمة' : `عرض القائمة: ${Math.round(width)} px`;
});
