const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
const SIDES = {'block-end': 'sotto', 'block-start': 'sopra, manca spazio sotto', 'inline-start': 'a sinistra', 'inline-end': 'a destra'};

// Il pannello si ancora al pulsante una volta sola; SF.Position lo segue durante lo scorrimento o il ridimensionamento.
// In prossimità del bordo inferiore lo sposta sopra il pulsante e lo mantiene dentro il frame.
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
