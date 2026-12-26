// La pagina simula il server che crea il tag. Dopo una breve attesa risponde
// con la nuova voce, selezionata dal campo. Un nome vuoto viene rifiutato.
const initializeCreateExample = async () => {
  await customElements.whenDefined('sf-input-lookup');
  const field = document.getElementById('lookup-create');
  if (!field || field.dataset.exampleReady === 'true') return;
  field.dataset.exampleReady = 'true';
  field.addEventListener('sf-input-lookup-create', (event) => {
    const {text, respond} = event.detail;
    respond(new Promise((resolve) => {
      setTimeout(() => resolve(text.length < 2
        ? {error: 'Il nome dell’etichetta deve contenere almeno due lettere'}
        : {value: `tag-${Date.now()}`, label: text, icon: 'sell'}), 500);
    }));
  });
};

initializeCreateExample();
