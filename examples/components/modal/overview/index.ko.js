const startModalExample = (Modal) => {
  if (Modal.registry.has('modal-example')) return;

  const text = document.createElement('p');
  text.className = 'm-0';
  text.textContent = '새 버전이 프로젝트 참여자에게 공개됩니다.';

  const button = (label, look) => {
    const node = document.createElement('button');
    node.type = 'button';
    node.className = `sf-button ${look} sf-button--size-1`;
    node.dataset.sfModalClose = 'modal-example';
    node.innerHTML = `<span class="sf-button-text-container">${label}</span>`;
    return node;
  };

  // 바닥글 행의 시작에 기본 응답 버튼을 두고
  // 옆에 강조하지 않은 취소 버튼을 둡니다.
  new Modal({
    id: 'modal-example',
    param: {
      container: '#modal-example-box',
      title: '변경 사항 게시?',
      size: 'question',
      contentNodes: [text],
      footerNodes: [
        button('게시', 'sf-button--default sf-button--primary'),
        button('취소', 'sf-button--ghost sf-button--on-surface'),
      ],
    },
  });
};

if (window.SF?.Loader) {
  window.SF.Loader.ready('Modal', startModalExample);
} else {
  window.addEventListener('sf-loader-init', () => window.SF.Loader.ready('Modal', startModalExample), {once: true});
}
