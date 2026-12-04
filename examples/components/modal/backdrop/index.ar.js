const startModalBackdrop = (Modal) => {
  const variants = {
    'default': ['هل تريد دفع الفاتورة رقم ٤١٨؟', '<p class="m-0">سيُخصم من بطاقتك مبلغ ١٢٬٤٠٠ روبل.</p>', {size: 'question'}],
    'focus': ['تسجيل الدخول', '<p class="m-0">تظهر الصفحة خلف النافذة معتمة وضبابية قليلًا.</p>', {overlayPreset: 'focus'}],
    'none': ['كيفية إدخال الرقم الضريبي الروسي', '<p class="m-0">يتألّف الرقم الضريبي الروسي من عشرة أرقام للشركة واثني عشر رقمًا لصاحب المنشأة الفردية.</p>', {overlay: false}],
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
