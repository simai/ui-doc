// Con apply="none" ogni selettore cambia solo il proprio valore. Il registro mostra l’evento change senza cambiare la lingua della pagina.

const initialize = async () => {
  await customElements.whenDefined('sf-language');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
