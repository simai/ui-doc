const registerArabic = () => {
  SF.language.registerAll('ar', {
    'sf-pagination': {
      'pages-label': 'الصفحات:',
      'total-label': 'المجموع:',
      'previous-label': 'الصفحة السابقة',
      'next-label': 'الصفحة التالية',
      'last-label': 'الأخيرة',
    },
    'sf-tag': {remove: 'إزالة', 'remove-named': 'إزالة {label}'},
  });
};

const initializeLanguageSwitch = async () => {
  const root = document.querySelector('[data-language-demo]');
  if (!root || root.dataset.exampleReady === 'true') return;
  await Promise.all([customElements.whenDefined('sf-pagination'), customElements.whenDefined('sf-tag')]);
  root.dataset.exampleReady = 'true';
  SF.language.registerAll('pt-BR', {
    'sf-empty-state': {'nothing-found-title': 'Nenhum resultado'},
    'sf-pagination': {
      'pages-label': 'Páginas:', 'total-label': 'Total:', 'range': '{from}–{to} de {total}',
      'page-size-text': '{size} por página', 'page-field-label': 'Página:', 'aria-label': 'Páginas de resultados',
      'first-label': 'Primeira página', 'previous-label': 'Página anterior', 'next-label': 'Próxima página', 'last-label': 'Última página',
    },
    'sf-tag': {remove: 'Remover', 'remove-named': 'Remover {label}'},
  });

  registerArabic();

  const result = root.querySelector('[data-language-result]');
  const pagination = root.querySelector('sf-pagination');
  const pageLabels = {'pt-BR': 'Páginas de pedidos', en: 'Order pages', ar: 'صفحات الطلبات'};
  const tag = root.querySelector('sf-tag');
  const report = () => {
    const label = tag.isConnected ? tag.closeLabel : '—';
    result.textContent = `Idioma: ${SF.language.current()} · rótulo do botão para remover a tag: “${label}”`;
  };

  const switchLanguage = (code, direction) => {
    SF.language.use(code);
    pagination.setAttribute('aria-label', pageLabels[code] ?? pageLabels.en);
    document.documentElement.lang = code;
    document.documentElement.dir = direction;
    root.lang = code;
    root.dir = direction;
    root.querySelectorAll('[data-language]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.language === code));
    });
    requestAnimationFrame(report);
  };

  root.addEventListener('click', (event) => {
    const button = event.target.closest('[data-language]');
    if (button) switchLanguage(button.dataset.language, button.dataset.direction);
  });
  tag.addEventListener('sf-tag-close', () => {
    tag.remove();
    report();
  });
  switchLanguage('pt-BR', 'ltr');
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeLanguageSwitch, {once: true});
} else {
  initializeLanguageSwitch();
}
