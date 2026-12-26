// 読み設定の言語としての行：sf-settingsはsf-settings-changedで選択を通知し、サイトはその言語でページを開きます。以下は、読者があらゆる場所に移動する場所を示しています。

const WHERE = {
  ja: 'ページは日本語で残ります: /ja/…',
  en: '英語版が開かれますか？: /en/…',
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
