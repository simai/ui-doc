// Su un sito puoi indicare la sezione aperta con history.replaceState(null, '', `#${id}`). Il frame della documentazione usa about:srcdoc e il browser impedisce questa modifica; qui l’indirizzo compare sotto il componente.
const showAddress = (id, source) => {
  document.querySelector('#accordion-from-code-state').textContent = `Indirizzo della sezione: #${id} (${source})`;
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
