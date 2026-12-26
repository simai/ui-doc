// Dois idiomas são suportados por um interruptor segmentado no cabeçalho: ambos são visíveis e uma pressão muda o idioma. Aqui, o interruptor atualiza o rótulo do menu do cabeçalho e define o idioma (lang) na raiz do exemplo, que está em um quadro de documentação.
const words = {
  'pt-BR': {catalog: 'Catálogo', pricing: 'Preços', contacts: 'Contatos'},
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
    docara.example.log('idioma', SF.language.current());
  };
  root.querySelectorAll('a').forEach((link) => link.addEventListener('click', (event) => event.preventDefault()));
  group.addEventListener('change', () => switchLanguage(group.value));
  switchLanguage(group.value || 'pt-BR');
};

initialize();
