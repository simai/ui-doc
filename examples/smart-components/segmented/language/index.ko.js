// 헤더의 분할 전환 컨트롤에 두 언어를 표시하고 한 번 눌러 전환합니다. 문서 프레임 안에서 헤더 메뉴의 레이블과 예제 루트의 lang을 바꿉니다.
const words = {
  ru: {catalog: '카탈로그', pricing: '가격', contacts: '연락처'},
  en: {catalog: 'Catalog', pricing: 'Pricing', contacts: 'Contacts'},
};

const initialize = async () => {
  const root = document.querySelector('[data-solution-language="segmented"]');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';
  await customElements.whenDefined('sf-segmented');
  const group = root.querySelector('sf-segmented');
  const switchLanguage = (code) => {
    SF.language.use(code);
    document.documentElement.lang = code;
    root.lang = code;
    root.querySelectorAll('[data-i18n]').forEach((link) => {
      link.textContent = words[code][link.dataset.i18n];
    });
    docara.example.log('언어', SF.language.current());
  };
  root.querySelectorAll('a').forEach((link) => link.addEventListener('click', (event) => event.preventDefault()));
  group.addEventListener('change', () => switchLanguage(group.value));
  switchLanguage(group.value || 'ru');
};

initialize();
