const startModalPositions = (Modal) => {
  const variants = {
    'center': ['주문 삭제 № 418?', '<p class="m-0">주문과 주문 이력이 영구 삭제됩니다.</p>', {position: 'center', size: 'question'}],
    'top': ['정기 점검', '<p class="m-0">16 11월, 시작 시간 02:00 까지 04:00 카드 결제를 사용할 수 없습니다.</p>', {position: 'top'}],
  };

  Object.entries(variants).forEach(([key, [title, html, options]]) => {
    const id = `modal-positions-${key}`;
    if (Modal.registry.has(id)) return;

    new Modal({
      id,
      param: {
        container: '#modal-example-box',
        title,
        html,
        ...options,
      },
    });
  });
};

if (window.SF?.Loader) {
  window.SF.Loader.ready('Modal', startModalPositions);
} else {
  window.addEventListener('sf-loader-init', () => window.SF.Loader.ready('Modal', startModalPositions), {once: true});
}
