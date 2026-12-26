// Auf einer normalen Seite aktualisiert history.replaceState(null, '', `#${id}`)
// den Abschnitt in der Adresse. Der Beispielrahmen hat keine eigene Adresse
// (about:srcdoc), deshalb zeigt das Beispiel die Adresse unter dem Akkordeon.
const showAddress = (id, source) => {
  document.querySelector('#accordion-from-code-state').textContent = `Abschnittsadresse: #${id} (${source})`;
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
