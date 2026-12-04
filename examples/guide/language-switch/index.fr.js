// Le site fournit les libellés arabes et choisit le verbe « Supprimer » pour les étiquettes françaises.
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
  registerArabic();

  SF.language.register('sf-tag', 'fr', {remove: 'Supprimer', 'remove-named': 'Supprimer {label}'});

  const result = root.querySelector('[data-language-result]');


  const pagination = root.querySelector('sf-pagination');
  const pageLabels = {fr: 'Pages de commandes', en: 'Order pages', ar: 'صفحات الطلبات'};
  const tag = root.querySelector('sf-tag');
  const report = () => {
    const label = tag.isConnected ? tag.closeLabel : '—';
    result.textContent = `Langue : ${SF.language.current()} · libellé du bouton de suppression: «${label}»`;
  };

  new MutationObserver(report).observe(tag, {
    subtree: true, childList: true, attributes: true, attributeFilter: ['aria-label'],
  });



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
  switchLanguage('fr', 'ltr');
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeLanguageSwitch, {once: true});
} else {
  initializeLanguageSwitch();
}
