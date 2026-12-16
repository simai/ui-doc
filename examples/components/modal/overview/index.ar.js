const startModalExample = (Modal) => {
  if (Modal.registry.has('modal-example')) return;

  const text = document.createElement('p');
  text.className = 'm-0';
  text.textContent = 'سيتاح الإصدار الجديد لأعضاء المشروع.';

  const button = (label, look) => {
    const node = document.createElement('button');
    node.type = 'button';
    node.className = `sf-button ${look} sf-button--size-1`;
    node.dataset.sfModalClose = 'modal-example';
    node.innerHTML = `<span class="sf-button-text-container">${label}</span>`;
    return node;
  };

  // ضع الإجراء الرئيسي أولًا في بداية صفّ التذييل، ثم زر «إلغاء» بمظهر أقل بروزًا.
  new Modal({
    id: 'modal-example',
    param: {
      container: '#modal-example-box',
      title: 'هل تريد نشر التغييرات؟',
      size: 'question',
      contentNodes: [text],
      footerNodes: [
        button('نشر', 'sf-button--default sf-button--primary'),
        button('إلغاء', 'sf-button--ghost sf-button--on-surface'),
      ],
    },
  });
};

if (window.SF?.Loader) {
  window.SF.Loader.ready('Modal', startModalExample);
} else {
  window.addEventListener('sf-loader-init', () => window.SF.Loader.ready('Modal', startModalExample), {once: true});
}
