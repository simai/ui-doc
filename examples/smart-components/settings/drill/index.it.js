// Con drill, il valore appare sotto il nome. Premendo la voce si aprono le opzioni nello stesso pannello, con un comando per tornare indietro. Gli interruttori restano nella propria riga.

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
