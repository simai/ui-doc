const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Tabs', () => {
  // Ein Link an anderer Stelle der Seite öffnet die dritte Registerkarte über ihre Nummer.
  document.querySelector('#tabs-open-history').addEventListener('click', () => {
    SF.Tabs.activate(document.querySelector('#project-tabs'), 2);
  });
}));
