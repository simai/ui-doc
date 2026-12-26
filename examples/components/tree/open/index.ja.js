const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Tree', () => {
  const tree = document.querySelector('#tree-open-files');
  const docs = tree.querySelector('[data-value="docs"]');
  const result = document.querySelector('#tree-open-result');

  // ファイル上で Enter キーを押すと、ページ側でそのファイルを開きます。
  tree.addEventListener('sf-tree-open', (event) => {
    result.textContent = `開いたファイル：${event.detail.value}`;
  });

  // ページ内の別のリンクからの操作と同様に、コードで枝を開きます。
  document.querySelector('#tree-open-docs').addEventListener('click', () => SF.Tree.open(docs));
  document.querySelector('#tree-close-docs').addEventListener('click', () => SF.Tree.close(docs));
}));
