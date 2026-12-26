// في صفحة الإعدادات ، تكون اللغة حقل نموذج: تحتوي القائمة المنسدلة مع البحث على أي عدد من اللغات. الصفحة يحفظ الاختيار ويطبقه.
const initialize = async () => {
  const root = document.querySelector('[data-solution-language="dropdown"]');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';
  await customElements.whenDefined('sf-dropdown');
  const picker = root.querySelector('sf-dropdown');
  const result = root.querySelector('[data-language-result]');
  picker.addEventListener('change', (event) => {
    if (event.target !== picker || !picker.value) return;
    SF.language.use(picker.value);
    root.lang = picker.value;
    result.textContent = `لغة الصفحة: ${SF.language.current()} (${picker.triggerText})`;
  });
};

initialize();
