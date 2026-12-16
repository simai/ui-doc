// rows: 最初は名前、最後はコントロール — 1行に短いオプション、スイッチ、スライダー。すべて一瞬で確認できる。

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
