const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
// SF.whenDefined espera un elemento del marcado y después una etiqueta que nadie carga.
const start = async () => {
  const SF = await sfReady();
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const tags = await SF.whenDefined('tile-metric');
  const tile = document.getElementById('when-defined-tile');
  log('SF.whenDefined', {tags, value: tile.getAttribute('value'), definido: Boolean(customElements.get('sf-tile-metric'))});
  document.getElementById('when-defined-absent').addEventListener('click', () => {
    let answered = false;
    SF.whenDefined('stepper').then(() => { answered = true; log('SF.whenDefined', 'sf-stepper definido'); });
    setTimeout(() => { if (!answered) log('SF.whenDefined', 'sf-stepper: sin respuesta después de 3 segundos porque la etiqueta no se está cargando'); }, 3000);
  });
};

start();
