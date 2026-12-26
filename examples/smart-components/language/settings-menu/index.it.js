// La lingua è una voce delle preferenze di lettura. sf-settings-changed comunica la scelta. Normalmente il sito apre la pagina nella lingua richiesta. Qui l’esito compare sotto il pannello.

const WHERE = {
  it: 'La pagina rimarrebbe in italiano: /it/…',
  en: 'Si aprirebbe la versione inglese: /en/…',
};

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  const result = document.querySelector('#language-settings-result');
  if (!result || result.dataset.exampleReady === 'true') return;
  result.dataset.exampleReady = 'true';
  document.addEventListener('sf-settings-changed', (event) => {
    if (event.detail?.id !== 'language') return;
    result.textContent = WHERE[event.detail.value] ?? '';
  });
};

initialize();
