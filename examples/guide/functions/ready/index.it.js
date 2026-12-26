const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
// SF.ready come Promise all’avvio e come funzione alla pressione del pulsante.
const start = async () => {
  const SF = await sfReady();
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  log('await SF.ready', {Loader: typeof SF.Loader, create: typeof SF.create, whenDefined: typeof SF.whenDefined});
  document.getElementById('ready-again').addEventListener('click', () => {
    let calledAt = 'in seguito';
    SF.ready(() => { calledAt = 'subito'; });
    log('SF.ready(fn)', {chiamata: calledAt});
  });
};

start();
