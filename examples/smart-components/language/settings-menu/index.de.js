// sf-settings meldet die gewählte Sprache. Die Seite bestimmt selbst das Ziel. Das Beispiel zeigt die Zieladresse an.
const WHERE = {
  de: 'Die Seite bleibt auf Deutsch: /de/…',
  en: 'Die englische Fassung würde geöffnet: /en/…',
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
