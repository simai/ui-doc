// 제출 버튼은 폼에 이름과 값을 보냅니다. onClick은 요소를 반환하고 loading은 처리 중에도 버튼 너비를 유지합니다.
const initialize = async () => {
  await customElements.whenDefined('sf-button');
  const form = document.querySelector('#buttons-form');
  const exporter = document.querySelector('#buttons-form-export');
  if (!form || !exporter || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  // 이 프레임은 allow-forms가 없는 샌드박스이므로 submit 이벤트가 발생하지 않습니다. 대신 제출 버튼을 누르면 전송할 값을 표시합니다. 실제 페이지에서는 submit 이벤트를 처리하세요.
  form.addEventListener('click', (event) => {
    const submitter = event.target.closest('button[type="submit"]');
    if (!submitter) return;
    event.preventDefault();
    const data = new FormData(form, submitter);
    docara.example.log('submit', `intent=${data.get('intent')}`);
  });
  form.addEventListener('reset', () => docara.example.log('reset', '형식 정리 완료'));
  exporter.onClick(() => {
    if (exporter.hasAttribute('loading')) return;
    docara.example.log('click', '수출 — loading');
    exporter.setAttribute('loading', '');
    setTimeout(() => {
      exporter.removeAttribute('loading');
      docara.example.log('완료', 'loading 촬영되었습니다.');
    }, 1500);
  });
};

initialize();
