const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
// Una pulsación larga abre el menú y una breve abre la tarjeta. SF.longPress descarta el clic posterior a la pulsación larga.
const start = async () => {
  await sfReady();
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const card = document.getElementById('long-press-card');
  const status = document.getElementById('long-press-status');
  const watch = window.SF.longPress.watch(card, {
    press: () => {
      status.textContent = 'Pulsación larga: se ha abierto el menú «⋯».';
      log('press', {ms: window.SF.longPress.ms});
    },
  });
  card.addEventListener('click', () => {
    if (watch.swallowed()) {
      log('click', 'descartado');
      return;
    }
    status.textContent = 'Pulsación breve: se ha abierto la tarjeta.';
    log('click', 'tarjeta abierta');
  });
};

start();
