document.querySelectorAll('[data-tree-selection-demo]').forEach((demo) => {
  const result = demo.querySelector('[data-tree-selection-result]');
  demo.addEventListener('sf-tree-select', (event) => {
    const item = demo.querySelector(`.sf-tree-item[data-value="${CSS.escape(String(event.detail.id))}"]`);
    const name = item?.querySelector('.sf-tree-item-name')?.textContent ?? event.detail.id;
    result.textContent = `Gewählter Ordner: ${name}`;
  });
});
