// Die Seite registriert arabische Texte. Fehlende Einträge verwenden die englischen Standardtexte.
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
  // Deutsche Beschriftungen für die Seitennavigation und die Schaltfläche zum Entfernen eines Tags.
  SF.language.registerAll('de', {
    'sf-pagination': {
      'pages-label': 'Seiten:', 'total-label': 'Gesamt:',
      'previous-label': 'Vorherige Seite', 'next-label': 'Nächste Seite',
      'first-label': 'Erste Seite', 'last-label': 'Letzte Seite',
      'range': '{from}–{to} von {total}', 'page-size-text': '{size} pro Seite',
      'page-field-label': 'Seite:', 'total-pages-text': 'von {total}',
    },
    'sf-tag': {remove: 'Entfernen', 'remove-named': '{label} entfernen'},
  });

  const result = root.querySelector('[data-language-result]');
  // Explizite Attribute haben Vorrang. Aktualisieren Sie sie deshalb beim Sprachwechsel.
  const pagination = root.querySelector('sf-pagination');
  const pageLabels = {de: 'Bestellseiten', en: 'Order pages', ar: 'صفحات الطلبات'};
  const tag = root.querySelector('sf-tag');
  const report = () => {
    const label = tag.isConnected ? tag.closeLabel : '—';
    result.textContent = `Sprache: ${SF.language.current()} · Beschriftung der Schaltfläche zum Entfernen: „${label}“`;
  };

  // Nach dem Sprachwechsel meldet das Beispiel den neuen zugänglichen Namen.
  new MutationObserver(report).observe(tag, {
    subtree: true, childList: true, attributes: true, attributeFilter: ['aria-label'],
  });

  // Die Auswahl setzt die Komponentensprache und die Attribute lang und dir.
  const switchLanguage = (code, direction) => {
    SF.language.use(code);
    pagination.setAttribute('aria-label', pageLabels[code] ?? pageLabels.en);
    document.documentElement.lang = code;
    document.documentElement.dir = direction;
    // Anschließend meldet der Statusbereich die aktualisierte Beschriftung.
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
  // Beim Schließen entfernt die Seite das Tag.
  tag.addEventListener('sf-tag-close', () => {
    tag.remove();
    report();
  });
  switchLanguage('de', 'ltr');
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeLanguageSwitch, {once: true});
} else {
  initializeLanguageSwitch();
}
