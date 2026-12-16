// Le cadre de documentation ne défile pas comme une page.
// Dans cet exemple, le bloc du rapport tient lieu de page. Sa position, son
// défilement et son événement scroll remplacent ceux de la fenêtre. Sur un site,
// ce relais est inutile : le bouton flottant suit directement le défilement de la page.
const page = document.querySelector('#fab-example-page');
Object.defineProperty(window, 'scrollY', {get: () => page.scrollTop});
window.scrollTo = (options) => page.scrollTo(options);
page.addEventListener('scroll', () => window.dispatchEvent(new Event('scroll')));

// Le bouton apparaît après 200 px de défilement et ramène en haut de la page au clic.
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Fab', (Fab) => {
  if (document.querySelector('.sf-fab')) return;
  const fab = new Fab({attrs: {'aria-label': 'Retour en haut'}});
  document.body.append(fab.render());
}));
