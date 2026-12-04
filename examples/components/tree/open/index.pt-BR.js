const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Tree', () => {
  const tree = document.querySelector('#tree-open-files');
  const docs = tree.querySelector('[data-value="docs"]');
  const result = document.querySelector('#tree-open-result');

  // Ao pressionar Enter sobre um arquivo, a página o abre.
  tree.addEventListener('sf-tree-open', (event) => {
    result.textContent = `Arquivo aberto: ${event.detail.value}`;
  });

  // O código abre um ramo da árvore, como faria um link em outro ponto da página.
  document.querySelector('#tree-open-docs').addEventListener('click', () => SF.Tree.open(docs));
  document.querySelector('#tree-close-docs').addEventListener('click', () => SF.Tree.close(docs));
}));
