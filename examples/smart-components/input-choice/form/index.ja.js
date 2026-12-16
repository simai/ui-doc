// フィールドは、ネイティブのラジオボタンおよびチェックボタンのようにフォームに参加する：1つのオプションにつき1つの項目、複数の値につき1項目ずつ、選択がなければ何も表示しない。必須設定により、カードが選ばれるまで送信は停止される。
const initialize = async () => {
  await customElements.whenDefined('sf-input-choice');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const form = document.querySelector('#choice-form');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    docara.example.log('submit', {delivery: data.getAll('delivery'), targets: data.getAll('targets')});
  });
  form.addEventListener('reset', () => docara.example.log('reset', '値は属性に戻りました。 value'));
};

initialize();
