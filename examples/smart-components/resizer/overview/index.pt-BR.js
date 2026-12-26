const log = document.querySelector('#resizer-log');
document.querySelector('#resizer-overview').addEventListener('sf-resizer-resize', (event) => {
  const {width, phase} = event.detail;
  if (phase !== 'move') log.textContent = `${phase === 'reset' ? 'Largura restaurada' : 'Nova largura'}: ${Math.round(width)} px`;
});
