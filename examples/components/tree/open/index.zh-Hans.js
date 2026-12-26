const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Tree', () => {
  const tree = document.querySelector('#tree-open-files');
  const docs = tree.querySelector('[data-value="docs"]');
  const result = document.querySelector('#tree-open-result');

  // 在文件上按 Enter，页面会打开文件。
  tree.addEventListener('sf-tree-open', (event) => {
    result.textContent = `已打开文件：${event.detail.value}`;
  });

  // 使用代码展开或折叠分支，页面其他位置的链接也可以调用这些方法。
  document.querySelector('#tree-open-docs').addEventListener('click', () => SF.Tree.open(docs));
  document.querySelector('#tree-close-docs').addEventListener('click', () => SF.Tree.close(docs));
}));
