// Avec apply="page" (par défaut), choisir une langue dans ce cadre appelle
// SF.language.use et définit lang et dir sur l’élément <html> du cadre.
// La pagination ci-dessous utilise alors la langue choisie.
// La page de documentation autour du cadre conserve sa propre langue.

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
