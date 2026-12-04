// sf-sortable は意図のみを報告します。ここでの各リストは自身の移動を適用します。
document.querySelectorAll('[data-sortable-demo]').forEach((demo) => {
  const status = demo.querySelector('[data-sortable-status]');
  demo.addEventListener('sf-sortable-move', (event) => {
    const { item, to, index } = event.detail;
    const list = demo.querySelector(`#${to}`);
    const element = demo.querySelector(`[data-sf-sortable-item="${item}"]`);
    if (!list || !element) return;
    element.remove();
    const items = [...list.querySelectorAll('[data-sf-sortable-item]')];
    list.insertBefore(element, items[index] || null);
    const label = [...element.childNodes].filter((node) => node.nodeType === Node.TEXT_NODE).map((node) => node.textContent).join('').trim();
    if (status) status.textContent = `「${label}」をリスト「${list.getAttribute('label')}」の ${index + 1} 番目に移動しました。`;
  });
});
