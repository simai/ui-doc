// sf-sortable은 이동 의도만 전달하고 페이지가 실제 항목을 옮깁니다.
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
    if (status) status.textContent = `${label} — 위치 ${index + 1} 목록에서 ${list.getAttribute('label')}.`;
  });
});
