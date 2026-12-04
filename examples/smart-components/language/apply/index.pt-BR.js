// apply="page" (padrão) dentro deste exemplo: a escolha aciona SF.language.use e define lang e dir no <html> do frame, assim a paginação abaixo responde na língua escolhida. A página de documentação ao redor do frame mantém sua própria língua.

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
