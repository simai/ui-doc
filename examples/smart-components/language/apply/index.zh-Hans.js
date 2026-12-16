// apply="page" 是默认设置。选择语言会调用 SF.language.use 并更新框架内 <html> 的 lang 和 dir；下方分页使用所选语言，外层文档保留原语言。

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
