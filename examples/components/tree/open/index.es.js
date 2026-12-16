const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Tree', () => {
  const tree = document.querySelector('#tree-open-files');
  const docs = tree.querySelector('[data-value="docs"]');
  const result = document.querySelector('#tree-open-result');

  // Al pulsar Intro sobre un archivo, la página lo abre.
  tree.addEventListener('sf-tree-open', (event) => {
    result.textContent = `Archivo abierto: ${event.detail.value}`;
  });

  // Abre una rama desde el código, como haría un enlace en otra parte de la página.
  document.querySelector('#tree-open-docs').addEventListener('click', () => SF.Tree.open(docs));
  document.querySelector('#tree-close-docs').addEventListener('click', () => SF.Tree.close(docs));
}));
