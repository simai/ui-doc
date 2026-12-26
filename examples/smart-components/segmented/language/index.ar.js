// لغتين تناسبان مفتاح مجزأ في الرأس: كلاهما مرئيان وصحافة واحدة تغير اللغة. هنا يقوم المفتاح بإعادة تسمية قائمة الرأس ويضع لانج على جذر المثال ، الموجود في إطار التوثيق.
const words = {
  ru: {catalog: 'الكتالوج', pricing: 'التسعير', contacts: 'جهات الاتصال'},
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
    docara.example.log('اللغة', SF.language.current());
  };
  root.querySelectorAll('a').forEach((link) => link.addEventListener('click', (event) => event.preventDefault()));
  group.addEventListener('change', () => switchLanguage(group.value));
  switchLanguage(group.value || 'ru');
};

initialize();
