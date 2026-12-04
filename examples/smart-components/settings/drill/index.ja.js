// drill: 値はその名前のもとで存在する；押すと同じパネル内のオプションが開き、戻る手段がある。スイッチはその行に残る。

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
