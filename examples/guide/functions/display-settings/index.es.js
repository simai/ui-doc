const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

// El marco no tiene almacenamiento persistente. La elección dura hasta que se recarga la página. En un sitio se conserva entre páginas.
const show = () => {
  const now = SF.displaySettings.current();
  document.getElementById('display-current').textContent = `textScale ${now.textScale}, scheme «${now.scheme}», textSpacing ${now.textSpacing}`;
};

const start = async () => {
  await sfReady();
  SF.displaySettings.subscribe((settings) => {
    log('subscribe', {textScale: settings.textScale, scheme: settings.scheme, textSpacing: settings.textSpacing});
    show();
  });
  show();
  const press = (id, run) => document.getElementById(id).addEventListener('click', () => { run(); show(); });
  press('display-large', () => SF.displaySettings.write({textScale: 150}));
  press('display-contrast', () => SF.displaySettings.write({scheme: 'black-on-white'}));
  press('display-wide', () => SF.displaySettings.write({textSpacing: 'wide'}));
  press('display-reset', () => SF.displaySettings.reset());
};

start();

// Solo en este ejemplo, el marco copia en <html> el tamaño de fuente de la página mediante un estilo en línea.
// Al elegir una escala de texto, se retira ese estilo para que se aplique la regla del núcleo.
let docaraRootSize = document.documentElement.style.fontSize;
const letTextScaleWork = () => {
  const root = document.documentElement;
  const scaled = root.hasAttribute('data-sf-text-scale');
  if (!scaled && root.style.fontSize) docaraRootSize = root.style.fontSize;
  if (scaled && root.style.fontSize) root.style.removeProperty('font-size');
  else if (!scaled && docaraRootSize && root.style.fontSize !== docaraRootSize) root.style.fontSize = docaraRootSize;
};
new MutationObserver(letTextScaleWork).observe(document.documentElement, {attributes: true, attributeFilter: ['data-sf-text-scale', 'style']});
