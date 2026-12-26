const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

// O quadro do exemplo não tem acesso ao armazenamento do navegador. A escolha vale até que
// a página seja recarregada. Em um site, a escolha vale para todas as páginas.
const show = () => {
  const now = SF.displaySettings.current();
  document.getElementById('display-current').textContent = `textScale ${now.textScale}, esquema “${now.scheme}”, textSpacing ${now.textSpacing}`;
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

// Somente neste exemplo: o quadro de documentação copia o tamanho da fonte raiz
// na própria tag <html>. O estilo inline tem prioridade sobre a regra do Core que redimensiona
// o texto. Ao escolher uma escala, o quadro deixa a regra do Core atuar.
// em um site comum, esse trecho é dispensável.
let docaraRootSize = document.documentElement.style.fontSize;
const letTextScaleWork = () => {
  const root = document.documentElement;
  const scaled = root.hasAttribute('data-sf-text-scale');
  if (!scaled && root.style.fontSize) docaraRootSize = root.style.fontSize;
  if (scaled && root.style.fontSize) root.style.removeProperty('font-size');
  else if (!scaled && docaraRootSize && root.style.fontSize !== docaraRootSize) root.style.fontSize = docaraRootSize;
};
new MutationObserver(letTextScaleWork).observe(document.documentElement, {attributes: true, attributeFilter: ['data-sf-text-scale', 'style']});
