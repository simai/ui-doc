const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
// SF.whenDefined per un elemento presente nel markup e per un tag che nessuno carica.
const start = async () => {
  const SF = await sfReady();
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const tags = await SF.whenDefined('tile-metric');
  const tile = document.getElementById('when-defined-tile');
  log('SF.whenDefined', {tags, value: tile.getAttribute('value'), definito: Boolean(customElements.get('sf-tile-metric'))});
  document.getElementById('when-defined-absent').addEventListener('click', () => {
    let answered = false;
    SF.whenDefined('stepper').then(() => { answered = true; log('SF.whenDefined', 'sf-stepper definito'); });
    setTimeout(() => { if (!answered) log('SF.whenDefined', 'sf-stepper: nessuna risposta dopo 3 secondi, il tag non è stato caricato'); }, 3000);
  });
};

start();
