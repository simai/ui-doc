// The language as a row of the reading settings: sf-settings reports the
// choice with sf-settings-changed, and the site opens the page in that
// language itself. Here the line below says where the reader would go.

const WHERE = {
  ru: 'Страница осталась бы на русском: /ru/…',
  en: 'Открылась бы английская версия: /en/…',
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
