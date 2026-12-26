// Solo para este ejemplo: el marco de la documentación carece del desplazamiento de una página,
// así que el bloque del informe hace de página. La posición de desplazamiento de la ventana,
// su desplazamiento y el evento scroll proceden del bloque. En un sitio
// se puede omitir esta parte: Fab sigue el desplazamiento de la propia página.
const page = document.querySelector('#fab-example-page');
Object.defineProperty(window, 'scrollY', {get: () => page.scrollTop});
window.scrollTo = (options) => page.scrollTo(options);
page.addEventListener('scroll', () => window.dispatchEvent(new Event('scroll')));

// El botón aparece tras desplazarse 200 px. Al pulsarlo, se vuelve al principio.
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Fab', (Fab) => {
  if (document.querySelector('.sf-fab')) return;
  const fab = new Fab({attrs: {'aria-label': 'Volver arriba'}});
  document.body.append(fab.render());
}));
