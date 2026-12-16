// 옵션의 개수는 레이블과 함께 event.detail.item에 전달됩니다.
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
