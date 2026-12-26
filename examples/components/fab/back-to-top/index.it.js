// Solo per questa dimostrazione, il riquadro del rapporto simula lo scorrimento della pagina e i relativi eventi. Su un sito il pulsante FAB segue direttamente la pagina.
const page = document.querySelector('#fab-example-page');
Object.defineProperty(window, 'scrollY', {get: () => page.scrollTop});
window.scrollTo = (options) => page.scrollTo(options);
page.addEventListener('scroll', () => window.dispatchEvent(new Event('scroll')));

// Il pulsante compare dopo 200 px di scorrimento. Premilo per tornare all’inizio.
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Fab', (Fab) => {
  if (document.querySelector('.sf-fab')) return;
  const fab = new Fab({attrs: {'aria-label': 'Torna in alto'}});
  document.body.append(fab.render());
}));
