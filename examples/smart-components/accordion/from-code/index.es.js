// En un sitio la sección abierta va a la dirección con la historia.replaceState(null, '', `#${id}`). Sólo para este ejemplo: el marco de documentación no tiene su propia dirección (sobre:srcdoc), el navegador se niega replaceState allí, así que la línea debajo del acordeón muestra la dirección en su lugar.
const showAddress = (id, source) => {
  document.querySelector('#accordion-from-code-state').textContent = `Dirección de la sección: #${id} (${source})`;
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
