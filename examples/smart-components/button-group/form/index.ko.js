// 선택한 옵션의 name=value를 제출합니다. 비활성 그룹은 제외되며 초기화하면 처음 지정한 값으로 돌아갑니다.
const initialize = async () => {
  await customElements.whenDefined('sf-segmented');
  const form = document.querySelector('#button-group-form');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  // 이 예제 프레임에서는 allow-forms를 허용하지 않아 submit 이벤트가 발생하지 않습니다. 대신 제출 버튼을 누르면 전송할 데이터를 표시합니다. 실제 페이지에서는 submit 이벤트를 처리하세요.
  form.addEventListener('click', (event) => {
    if (!event.target.closest('button[type="submit"]')) return;
    event.preventDefault();
    const data = [...new FormData(form)].map(([key, value]) => `${key}=${value}`);
    docara.example.log('submit', data.join(', ') || '비어 있음');
  });
  form.addEventListener('reset', () => {
    // 그룹은 자체 reset 핸들러에서 값을 복원합니다. 핸들러가 끝난 후 값을 읽으세요.
    setTimeout(() => {
      docara.example.log('reset', `period=${form.querySelector('[name="period"]').value}`);
    });
  });
};

initialize();
