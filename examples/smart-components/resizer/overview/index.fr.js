const log = document.querySelector('#resizer-log');
document.querySelector('#resizer-overview').addEventListener('sf-resizer-resize', (event) => {
  const {width, phase} = event.detail;
  if (phase !== 'move') log.textContent = `${phase === 'reset' ? 'Largeur rétablie' : 'Nouvelle largeur'}: ${Math.round(width)} px`;
});
