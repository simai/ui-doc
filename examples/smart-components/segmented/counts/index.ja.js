// オプションの数は、イベント.detail.itemと共にラベルと共に到達します。
const initialize = async () => {
  await customElements.whenDefined('sf-segmented');
  const group = document.querySelector('sf-segmented');
  if (!group || group.dataset.exampleReady === 'true') return;
  group.dataset.exampleReady = 'true';
  group.addEventListener('change', (event) => {
    const {item} = event.detail;
    docara.example.log('change', {value: event.detail.value, label: item?.label, count: item?.count});
  });
};

initialize();
