const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Tree', () => {
  const tree = document.querySelector('#tree-open-files');
  const docs = tree.querySelector('[data-value="docs"]');
  const result = document.querySelector('#tree-open-result');

  // La touche Entrée sur un fichier demande à la page de l’ouvrir.
  tree.addEventListener('sf-tree-open', (event) => {
    result.textContent = `Fichier ouvert : ${event.detail.value}`;
  });

  // Ouvrez une branche par script comme le ferait un lien situé ailleurs dans la page.
  document.querySelector('#tree-open-docs').addEventListener('click', () => SF.Tree.open(docs));
  document.querySelector('#tree-close-docs').addEventListener('click', () => SF.Tree.close(docs));
}));
