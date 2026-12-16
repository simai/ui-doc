// Nur für dieses Beispiel: Der Rahmen der Dokumentation scrollt nicht wie eine eigenständige Seite.
// Der Berichtsblock übernimmt deshalb die Rolle der Seite. Die Scrollposition,
// der Scrollweg und das scroll-Ereignis stammen aus dem Block. Auf einer eigenständigen Seite
// entfällt dieser Teil, weil Fab der Seite selbst folgt.
const page = document.querySelector('#fab-example-page');
Object.defineProperty(window, 'scrollY', {get: () => page.scrollTop});
window.scrollTo = (options) => page.scrollTo(options);
page.addEventListener('scroll', () => window.dispatchEvent(new Event('scroll')));

// Nach 200 px Scrollweg erscheint die Schaltfläche. Ein Klick springt zum Seitenanfang.
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Fab', (Fab) => {
  if (document.querySelector('.sf-fab')) return;
  const fab = new Fab({attrs: {'aria-label': 'Zu der Oberseite'}});
  document.body.append(fab.render());
}));
