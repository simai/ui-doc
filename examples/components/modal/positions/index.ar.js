const startModalPositions = (Modal) => {
  const variants = {
    'center': ['هل تريد حذف الطلب رقم ٤١٨؟', '<p class="m-0">يؤدّي هذا إلى حذف الطلب وسجلّه نهائيًا.</p>', {position: 'center', size: 'question'}],
    'top': ['صيانة مجدولة', '<p class="m-0">سيتوقّف الدفع بالبطاقة يوم ١٦ نوفمبر من الثانية إلى الرابعة صباحًا.</p>', {position: 'top'}],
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
