// 누르면 click이 발생합니다. 제출용 아이콘 버튼은 일반 제출 버튼처럼 폼을 제출합니다.
const initialize = async () => {
  await customElements.whenDefined('sf-button-icon');
  const form = document.querySelector('#icon-buttons-search');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  for (const button of document.querySelectorAll('sf-button-icon[data-action]')) {
    button.onClick(() => docara.example.log('click', button.getAttribute('aria-label')));
  }
  // 이 예제 프레임에서는 allow-forms를 허용하지 않아 submit 이벤트가 발생하지 않습니다. 대신 제출 버튼을 누르면 전송할 데이터를 표시합니다. 실제 페이지에서는 submit 이벤트를 처리하세요.
  form.addEventListener('click', (event) => {
    if (!event.target.closest('button[type="submit"]')) return;
    event.preventDefault();
    docara.example.log('submit', `${form.getAttribute('action')}, q=${form.querySelector('sf-input').value}`);
  });
};

initialize();
