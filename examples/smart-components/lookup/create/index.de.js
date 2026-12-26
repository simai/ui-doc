// Die Seite erstellt den Tag wie ein Server. Nach kurzer Zeit gibt sie
// den neuen Eintrag zurück, den das Feld auswählt. Ein leerer Name wird abgelehnt.
const initializeCreateExample = async () => {
  await customElements.whenDefined('sf-input-lookup');
  const field = document.getElementById('lookup-create');
  if (!field || field.dataset.exampleReady === 'true') return;
  field.dataset.exampleReady = 'true';
  field.addEventListener('sf-input-lookup-create', (event) => {
    const {text, respond} = event.detail;
    respond(new Promise((resolve) => {
      setTimeout(() => resolve(text.length < 2
        ? {error: 'Der Tag-Name muss mindestens zwei Buchstaben enthalten'}
        : {value: `tag-${Date.now()}`, label: text, icon: 'sell'}), 500);
    }));
  });
};

initializeCreateExample();
