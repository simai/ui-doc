const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Tabs', () => {
  // Un enlace en otra parte de la página abre la tercera pestaña por su número.
  document.querySelector('#tabs-open-history').addEventListener('click', () => {
    SF.Tabs.activate(document.querySelector('#project-tabs'), 2);
  });
}));
