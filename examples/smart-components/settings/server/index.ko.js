// 페이지는 change를 취소하고 서버 응답(여기서는 타이머)을 기다린 뒤 setValue로 저장 결과를 적용합니다. 푸시 설정은 거부되므로 스위치 상태가 유지됩니다.

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const settings = document.querySelector('#settings-server');
  const save = (id) => new Promise((resolve) => setTimeout(() => resolve(id !== 'push'), 600));
  settings.addEventListener('sf-settings-change', async (event) => {
    event.preventDefault();
    const {id, value} = event.detail;
    docara.example.log('보존합니다.…', `${id}: ${JSON.stringify(value)}`);
    if (await save(id)) {
      docara.example.log(`setValue("${id}", ${JSON.stringify(value)})`, settings.setValue(id, value));
    } else {
      docara.example.log('서버가 접속을 거부했습니다.', id);
    }
  });
};

initialize();
