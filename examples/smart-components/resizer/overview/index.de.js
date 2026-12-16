const log = document.querySelector('#resizer-log');
document.querySelector('#resizer-overview').addEventListener('sf-resizer-resize', (event) => {
  const {width, phase} = event.detail;
  if (phase !== 'move') log.textContent = `${phase === 'reset' ? 'Ausgangsbreite wiederhergestellt' : 'Neue Breite'}: ${Math.round(width)} px`;
});
