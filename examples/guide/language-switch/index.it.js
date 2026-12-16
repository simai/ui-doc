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
  SF.language.registerAll('it', {
    'sf-pagination': {
      'aria-label': 'Pagine dei risultati',
      'first-label': 'Prima pagina',
      'last-label': 'Ultima pagina',
      'next-label': 'Pagina successiva',
      'previous-label': 'Pagina precedente',
      'next-text': 'Avanti',
      'previous-text': 'Indietro',
      'of-pages': '{page} di {count}',
      'page-field-label': 'Pagina:',
      'page-label': 'Pagina',
      'page-size-label': 'Per pagina:',
      'page-size-text': '{size} per pagina',
      'pages-label': 'Pagine:',
      'range': '{from}–{to} di {total}',
      'title-page': 'Pagina {page}',
      'total-label': 'Totale:',
    },
    'sf-tag': {remove: 'Rimuovi', 'remove-named': 'Rimuovi {label}'},
  });
  registerArabic();

  const result = root.querySelector('[data-language-result]');
  const pagination = root.querySelector('sf-pagination');
  const pageLabels = {it: 'Pagine degli ordini', en: 'Order pages', ar: 'صفحات الطلبات'};
  const tag = root.querySelector('sf-tag');
  const report = () => {
    const label = tag.isConnected ? tag.querySelector('button[aria-label]')?.getAttribute('aria-label') : null;
    result.textContent = `Lingua: ${root.lang} · nome del pulsante di rimozione del tag: «${label ?? '—'}»`;
  };

  new MutationObserver(report).observe(tag, {subtree: true, childList: true, attributes: true, attributeFilter: ['aria-label']});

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
  switchLanguage('it', 'ltr');
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeLanguageSwitch, {once: true});
} else {
  initializeLanguageSwitch();
}
