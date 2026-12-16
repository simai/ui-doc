// Con rows, il nome sta all’inizio della riga e il controllo alla fine. Le opzioni brevi, l’interruttore e il cursore sono tutti visibili nello stesso pannello.

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
