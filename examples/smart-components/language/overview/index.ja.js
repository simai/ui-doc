// 選択者はここでのみ値を変更（apply="none"）します。この例では、各選択が送信する変更をリストアップしています。ページを切り替えません。

const initialize = async () => {
  await customElements.whenDefined('sf-language');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
