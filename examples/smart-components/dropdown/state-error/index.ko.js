// 오류를 표시하거나 해제하는 주체는 페이지입니다. 상태를 고르지 않고 저장하면 오류가 표시되고 옵션을 고르면 지워집니다. 폼 제출 핸들러처럼 버튼을 누를 때 검사합니다.
const initialize = async () => {
  await customElements.whenDefined('sf-dropdown');
  const status = document.querySelector('sf-dropdown[name="status"]');
  // sf-button이 내부 버튼에도 data-*를 전달하므로 어느 요소에서든 속성을 읽을 수 있습니다.
  const save = document.querySelector('[data-save]');
  if (!status || !save || status.dataset.exampleReady === 'true') return;
  status.dataset.exampleReady = 'true';
  save.addEventListener('click', () => {
    const empty = !status.value;
    status.setError({message: empty ? '요청 상태를 선택하세요.' : ''});
    docara.example.log('save', {value: status.value, invalid: empty});
  });
  status.addEventListener('change', () => {
    if (status.value) status.setError({message: ''});
    docara.example.log('change', {value: status.value});
  });
};

initialize();
