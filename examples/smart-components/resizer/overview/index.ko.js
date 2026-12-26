const log = document.querySelector('#resizer-log');
document.querySelector('#resizer-overview').addEventListener('sf-resizer-resize', (event) => {
  const {width, phase} = event.detail;
  if (phase !== 'move') log.textContent = `${phase === 'reset' ? '기본 너비로 복원됨' : '변경된 너비'}: ${Math.round(width)} px`;
});
