// 네이티브 라디오·체크박스처럼 선택값마다 한 항목을 제출하고 선택이 없으면 제외합니다. required이면 카드를 선택하기 전까지 제출할 수 없습니다.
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
  form.addEventListener('reset', () => docara.example.log('reset', '값들이 속성으로 돌아왔습니다. value'));
};

initialize();
