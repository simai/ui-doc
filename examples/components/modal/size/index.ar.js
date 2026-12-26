const startModalSize = (Modal) => {
  const variants = {
    'question': ['هل تريد حذف مجلّد «السجلّات»؟', '<p class="m-0">نافذة تأكيد بعرض 28rem.</p>', {size: 'question'}],
    'form': ['إعادة تسمية المجلّد', '<p class="m-0">نافذة النموذج الافتراضية (36rem) لمهمة قصيرة تتضمّن خمسة إلى سبعة حقول.</p>', {}],
    'wide': ['مقارنة الخطط', '<p class="m-0">نافذة عريضة (48rem) للقراءة والجداول والمقارنات.</p>', {size: 'wide'}],
    'full': ['Contract_2026.pdf', '<p class="m-0">المستند مفتوح بملء الشاشة.</p>', {size: 'full'}],
  };

  Object.entries(variants).forEach(([key, [title, html, options]]) => {
    const id = `modal-size-${key}`;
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
  window.SF.Loader.ready('Modal', startModalSize);
} else {
  window.addEventListener('sf-loader-init', () => window.SF.Loader.ready('Modal', startModalSize), {once: true});
}
