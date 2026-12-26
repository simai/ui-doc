const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Tree', () => {
  const tree = document.querySelector('#tree-open-files');
  const docs = tree.querySelector('[data-value="docs"]');
  const result = document.querySelector('#tree-open-result');

  // Premendo Invio su un file, la pagina lo apre.
  tree.addEventListener('sf-tree-open', (event) => {
    result.textContent = `File aperto: ${event.detail.value}`;
  });

  // Espansione e chiusura di un ramo da codice, ad esempio tramite un link sulla pagina.
  document.querySelector('#tree-open-docs').addEventListener('click', () => SF.Tree.open(docs));
  document.querySelector('#tree-close-docs').addEventListener('click', () => SF.Tree.close(docs));
}));
