// ボタンでパネルを開き、選択で掘り下げ、スイッチでその行を切り替えます。ログには、要求（変更）と事実（変更された）が記録されます。

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
