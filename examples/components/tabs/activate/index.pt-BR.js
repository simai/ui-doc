const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Tabs', () => {
  // Um link em outro ponto da página abre a terceira aba pelo índice.
  document.querySelector('#tabs-open-history').addEventListener('click', () => {
    SF.Tabs.activate(document.querySelector('#project-tabs'), 2);
  });
}));
