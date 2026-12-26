// Sur un site, history.replaceState inscrit l’ancre de la section ouverte dans l’URL. Le cadre de cet exemple utilise about:srcdoc et ne peut pas modifier l’URL. La ligne sous l’accordéon indique donc l’adresse.
const showAddress = (id, source) => {
  document.querySelector('#accordion-from-code-state').textContent = `Adresse de la section: #${id} (${source})`;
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
