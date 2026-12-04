const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
// SF.whenDefined für ein Element im Markup und für einen Tag, den niemand lädt.
const start = async () => {
  const SF = await sfReady();
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const tags = await SF.whenDefined('tile-metric');
  const tile = document.getElementById('when-defined-tile');
  log('SF.whenDefined', {tags, value: tile.getAttribute('value'), definiert: Boolean(customElements.get('sf-tile-metric'))});
  document.getElementById('when-defined-absent').addEventListener('click', () => {
    let answered = false;
    SF.whenDefined('stepper').then(() => { answered = true; log('SF.whenDefined', 'sf-stepper definiert'); });
    setTimeout(() => { if (!answered) log('SF.whenDefined', 'sf-stepper: keine Antwort nach 3 Sekunden. Der Tag wurde nicht geladen'); }, 3000);
  });
};

start();
