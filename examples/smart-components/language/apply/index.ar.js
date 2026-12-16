// apply — "page" (الافتراضي) داخل إطار هذا المثال: الاختيار يدعو SF.language.use وتعيين لانج ودير على الإطار <html>، وبالتالي فإن ترقيم الصفحات أدناه يجيب باللغة المختارة. صفحة الوثائق حول الإطار تحافظ على لغتها الخاصة.

const initialize = async () => {
  await customElements.whenDefined('sf-language');
  const picker = document.querySelector('#language-apply');
  const root = document.querySelector('#language-apply-root');
  if (!picker || !root || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  const html = document.documentElement;
  const show = () => {
    root.textContent = `<html lang="${html.getAttribute('lang') ?? ''}" dir="${html.getAttribute('dir') ?? 'ltr'}">`;
  };
  new MutationObserver(show).observe(html, {attributes: true, attributeFilter: ['lang', 'dir']});
  show();
};

initialize();
