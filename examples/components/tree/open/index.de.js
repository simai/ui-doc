const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Tree', () => {
  const tree = document.querySelector('#tree-open-files');
  const docs = tree.querySelector('[data-value="docs"]');
  const result = document.querySelector('#tree-open-result');

  // Eingabe auf einer Datei öffnet sie.
  tree.addEventListener('sf-tree-open', (event) => {
    result.textContent = `Offener Datei: ${event.detail.value}`;
  });

  // Einen Zweig per Code öffnen, wie bei einem Link an anderer Stelle der Seite.
  document.querySelector('#tree-open-docs').addEventListener('click', () => SF.Tree.open(docs));
  document.querySelector('#tree-close-docs').addEventListener('click', () => SF.Tree.close(docs));
}));
