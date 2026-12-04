// Con href il pulsante genera un link. L’esempio mostra la destinazione senza lasciare il frame. Lo schema ftp: viene rifiutato e il componente rimane un pulsante.
const initialize = async () => {
  await customElements.whenDefined('sf-button');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('click', (event) => {
    const host = event.target.closest('sf-button');
    if (!host) return;
    const link = event.target.closest('a[href]');
    if (link) {
      event.preventDefault();
      docara.example.log('<a>', link.getAttribute('href'));
    } else {
      docara.example.log('<button>', 'nessun collegamento: lo schema ftp: non è supportato');
    }
  });
};

initialize();
