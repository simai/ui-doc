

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

  SF.language.registerAll('ko', {
  "sf-pagination": {
    "aria-label": "결과 페이지",
    "pages-label": "페이지:",
    "total-label": "전체:",
    "range": "{total}개 중 {from}–{to}",
    "page-size-text": "{size}개씩",
    "page-field-label": "페이지:",
    "first-label": "처음",
    "previous-label": "이전 페이지",
    "next-label": "다음 페이지",
    "last-label": "마지막"
  },
  "sf-tag": {
    "remove": "제거",
    "remove-named": "{label} 제거"
  }
});
  registerArabic();

  const result = root.querySelector('[data-language-result]');

  const pagination = root.querySelector('sf-pagination');
  const pageLabels = {ko: '주문 목록 페이지', en: 'Order pages', ar: 'صفحات الطلبات'};
  const tag = root.querySelector('sf-tag');
  const report = () => {
    const label = tag.isConnected ? tag.closeLabel : '—';
    result.textContent = `언어: ${SF.language.current()} · 태그 삭제 버튼 이름: ${label}`;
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
  switchLanguage('ko', 'ltr');
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeLanguageSwitch, {once: true});
} else {
  initializeLanguageSwitch();
}
