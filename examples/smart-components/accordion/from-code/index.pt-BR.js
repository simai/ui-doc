// Em um site, a seção aberta é inserida no endereço usando history.replaceState(null, '', `#${id}`). Apenas neste exemplo: o quadro de documentação não possui endereço próprio (about:srcdoc), por isso o navegador recusa a chamada replaceState, e, por isso, a linha abaixo do acordeão exibe o endereço.
const showAddress = (id, source) => {
  document.querySelector('#accordion-from-code-state').textContent = `Endereço da seção: #${id} (${source})`;
};

const initialize = async () => {
  await customElements.whenDefined('sf-accordion');
  const faq = document.querySelector('#accordion-from-code');
  if (!faq || faq.dataset.exampleReady === 'true') return;
  faq.dataset.exampleReady = 'true';

  faq.addEventListener('sf-accordion-toggle', (event) => {
    if (event.detail.open) showAddress(event.detail.id, event.detail.source);
  });
  document.querySelector('#accordion-open-price').addEventListener('click', () => faq.open('price'));
  document.querySelector('#accordion-toggle-stock').addEventListener('click', () => faq.toggle('stock'));
};

initialize();
