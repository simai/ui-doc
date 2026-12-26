const startModalBackdrop = (Modal) => {
  const variants = {
    'default': ['청구서 결제 № 418?', '<p class="m-0">카드 결제 금액: 12 400 ₽.</p>', {size: 'question'}],
    'focus': ['계정 로그인', '<p class="m-0">창 뒤의 페이지가 어두워지고 살짝 흐려집니다.</p>', {overlayPreset: 'focus'}],
    'none': ['러시아 납세자 번호(INN) 입력 방법', '<p class="m-0">러시아 법인의 납세자 번호는 — 10 자리이며 개인사업자는 — 12 자리입니다.</p>', {overlay: false}],
  };

  Object.entries(variants).forEach(([key, [title, html, options]]) => {
    const id = `modal-backdrop-${key}`;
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
  window.SF.Loader.ready('Modal', startModalBackdrop);
} else {
  window.addEventListener('sf-loader-init', () => window.SF.Loader.ready('Modal', startModalBackdrop), {once: true});
}
