const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Tree', () => {
  const tree = document.querySelector('#tree-open-files');
  const docs = tree.querySelector('[data-value="docs"]');
  const result = document.querySelector('#tree-open-result');

  // 파일에서 Enter를 누르면 페이지가 파일을 엽니다.
  tree.addEventListener('sf-tree-open', (event) => {
    result.textContent = `열린 파일: ${event.detail.value}`;
  });

  // 페이지의 다른 링크를 누른 것처럼 코드에서 분기를 엽니다.
  document.querySelector('#tree-open-docs').addEventListener('click', () => SF.Tree.open(docs));
  document.querySelector('#tree-close-docs').addEventListener('click', () => SF.Tree.close(docs));
}));
