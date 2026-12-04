const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
const SIDES = {'block-end': 'unten', 'block-start': 'oben, da unten kein Platz war', 'inline-start': 'links', 'inline-end': 'rechts'};

// Das Panel wird einmal an der Schaltfläche verankert. SF.Position führt es beim Scrollen und bei Größenänderungen nach,
// öffnet es am unteren Rand nach oben und hält es innerhalb des Rahmens.
const start = async () => {
  const SF = await sfReady();
  const anchor = document.getElementById('position-anchor');
  const panel = document.getElementById('position-panel');
  const scroller = anchor.closest('.position-scroller');
  scroller.scrollTop = scroller.scrollHeight;
  SF.Position.anchor(anchor, panel, {
    side: 'block-end',
    onPosition: ({side}) => { panel.querySelector('[data-side]').textContent = SIDES[side] ?? side; },
  });
};

start();
