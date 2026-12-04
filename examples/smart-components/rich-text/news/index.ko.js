// 폼은 필드 이름으로 정제한 HTML을 제출합니다. change는 필드 전체를 벗어날 때 발생합니다.
const initialize = async () => {
  await customElements.whenDefined('sf-input-rich');
  const form = document.querySelector('#rich-text-news');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  const body = form.querySelector('sf-input-rich[name="body"]');
  body.addEventListener('change', () => docara.example.log('change', {value: body.value}));
  // 예제 프레임에서는 폼을 보내지 않고 버튼이 필드를 검사한 뒤 제출할 값을 로그에 표시합니다.
  form.querySelector('[data-example-send]').addEventListener('click', () => {
    docara.example.log('FormData', Object.fromEntries(new FormData(form)));
  });
};

initialize();
