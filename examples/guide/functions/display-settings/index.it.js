const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

// Il frame non dispone di archiviazione persistente: la scelta dura fino al ricaricamento.
// Su un sito la preferenza si applica a tutte le pagine.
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

// Solo in questo esempio: il frame copia su <html> la dimensione del carattere radice come stile inline.
// Lo stile inline avrebbe precedenza sulla regola del core che ridimensiona il testo.
// Quando è attiva una scala, il frame lascia che il core la applichi.
// Sul sito non occorre questo adattamento.
let docaraRootSize = document.documentElement.style.fontSize;
const letTextScaleWork = () => {
  const root = document.documentElement;
  const scaled = root.hasAttribute('data-sf-text-scale');
  if (!scaled && root.style.fontSize) docaraRootSize = root.style.fontSize;
  if (scaled && root.style.fontSize) root.style.removeProperty('font-size');
  else if (!scaled && docaraRootSize && root.style.fontSize !== docaraRootSize) root.style.fontSize = docaraRootSize;
};
new MutationObserver(letTextScaleWork).observe(document.documentElement, {attributes: true, attributeFilter: ['data-sf-text-scale', 'style']});
