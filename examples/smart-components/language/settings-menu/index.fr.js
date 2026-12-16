// Dans les réglages de lecture, sf-settings signale la langue choisie
// avec sf-settings-changed. Le site ouvre lui-même la page traduite.
// Ici, la ligne sous le sélecteur affiche la destination correspondante.

const WHERE = {
  fr: 'La page resterait en français : /fr/…',
  en: 'La version anglaise s’ouvrirait: /en/…',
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
