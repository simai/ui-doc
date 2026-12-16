// 언어 선택기는 폼 필드입니다. 제출하면 이름과 언어 코드를 보내고 초기화하면 처음 값으로 돌아갑니다. 예제에서는 페이지에 머물며 제출할 데이터를 표시합니다.

const initialize = async () => {
  await customElements.whenDefined('sf-language');
  const form = document.querySelector('#language-form');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  // 이 예제 프레임에서는 allow-forms를 허용하지 않아 submit 이벤트가 발생하지 않습니다. 대신 제출 버튼을 누르면 전송할 데이터를 표시합니다. 실제 페이지에서는 submit 이벤트를 처리하세요.
  form.addEventListener('click', (event) => {
    if (!event.target.closest('button[type="submit"]')) return;
    event.preventDefault();
    docara.example.log('submit', `language=${new FormData(form).get('language')}`);
  });
  form.addEventListener('reset', () => docara.example.log('reset', '의미가 다시 de'));
};

initialize();
