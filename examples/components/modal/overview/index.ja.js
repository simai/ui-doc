const startModalExample = (Modal) => {
  if (Modal.registry.has('modal-example')) return;

  const text = document.createElement('p');
  text.className = 'm-0';
  text.textContent = '新しいバージョンがプロジェクトのメンバーに公開されます。';

  const button = (label, look) => {
    const node = document.createElement('button');
    node.type = 'button';
    node.className = `sf-button ${look} sf-button--size-1`;
    node.dataset.sfModalClose = 'modal-example';
    node.innerHTML = `<span class="sf-button-text-container">${label}</span>`;
    return node;
  };

  // フッターの先頭に主操作を置き、「キャンセル」はその横に控えめに表示します。
  new Modal({
    id: 'modal-example',
    param: {
      container: '#modal-example-box',
      title: '変更を公開しますか？',
      size: 'question',
      contentNodes: [text],
      footerNodes: [
        button('公開', 'sf-button--default sf-button--primary'),
        button('キャンセル', 'sf-button--ghost sf-button--on-surface'),
      ],
    },
  });
};

if (window.SF?.Loader) {
  window.SF.Loader.ready('Modal', startModalExample);
} else {
  window.addEventListener('sf-loader-init', () => window.SF.Loader.ready('Modal', startModalExample), {once: true});
}
