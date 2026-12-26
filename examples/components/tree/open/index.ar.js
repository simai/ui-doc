const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Tree', () => {
  const tree = document.querySelector('#tree-open-files');
  const docs = tree.querySelector('[data-value="docs"]');
  const result = document.querySelector('#tree-open-result');

  // تفتح الصفحة الملف عند الضغط على Enter.
  tree.addEventListener('sf-tree-open', (event) => {
    result.textContent = `فُتح الملف: ${event.detail.value}`;
  });

  // افتح الفرع برمجيًا كما يفعل رابط في مكان آخر من الصفحة.
  document.querySelector('#tree-open-docs').addEventListener('click', () => SF.Tree.open(docs));
  document.querySelector('#tree-close-docs').addEventListener('click', () => SF.Tree.close(docs));
}));
