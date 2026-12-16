// 버튼 하나에 여러 언어를 담습니다. 각 항목을 해당 언어(lang)로 쓰고 선택된 라디오 행의 배경을 강조합니다.
const languages = [
  {code: 'ru', name: '러시아어', dir: 'ltr'},
  {code: 'en', name: 'English', dir: 'ltr'},
  {code: 'ar', name: 'العربية', dir: 'rtl'},
];

const initialize = async () => {
  const root = document.querySelector('[data-solution-language="menu"]');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';
  await Promise.all(['sf-menu-context', 'sf-button-icon', 'sf-pagination'].map((tag) => customElements.whenDefined(tag)));
  // 컴포넌트에 아랍어 문구가 내장되어 있지 않아 페이지에서 등록합니다.
  SF.language.registerAll('ar', {
    'sf-pagination': {'pages-label': 'الصفحات:', 'total-label': 'المجموع:', 'previous-label': 'الصفحة السابقة', 'next-label': 'الصفحة التالية', 'last-label': 'الأخيرة'},
  });
  const anchor = root.querySelector('[data-language-anchor]');
  const menu = root.querySelector('sf-menu-context');
  const pagination = root.querySelector('sf-pagination');
  const result = root.querySelector('[data-language-result]');
  const labels = {ru: '주문 페이지', en: 'Order pages', ar: 'صفحات الطلبات'};
  let current = 'ru';

  const switchLanguage = (code) => {
    const language = languages.find((item) => item.code === code);
    current = code;
    SF.language.use(code);
    document.documentElement.lang = code;
    document.documentElement.dir = language.dir;
    root.lang = code;
    root.dir = language.dir;
    pagination.setAttribute('aria-label', labels[code]);
    anchor.setAttribute('aria-label', `언어: ${language.name}`);
    menu.entries = languages.map((item) => ({id: item.code, text: item.name, lang: item.code, kind: 'radio', checked: item.code === code}));
    result.textContent = `페이지 언어: ${SF.language.current()}`;
  };

  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    if (event.detail.id !== current) switchLanguage(event.detail.id);
  });
  switchLanguage('ru');
};

initialize();
