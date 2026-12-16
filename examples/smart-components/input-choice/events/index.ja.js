// 入力後、1回の押下ごとに変更；詳細には新しい値、値のリスト、選択されたオプション、および現在選択されているかどうかが含まれます。
const initialize = async () => {
  await customElements.whenDefined('sf-input-choice');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const field = document.querySelector('#choice-events');
  for (const type of ['input', 'change']) {
    field.addEventListener(type, (event) => {
      const {value, values, item, checked} = event.detail ?? {};
      docara.example.log(type, {value, values, item: item?.value, checked});
    });
  }
};

initialize();
