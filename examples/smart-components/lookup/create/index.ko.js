// 페이지가 서버처럼 잠시 뒤 새 태그로 응답하면 필드가 선택합니다. 너무 짧은 이름은 거부합니다.
const initializeCreateExample = async () => {
  await customElements.whenDefined('sf-input-lookup');
  const field = document.getElementById('lookup-create');
  if (!field || field.dataset.exampleReady === 'true') return;
  field.dataset.exampleReady = 'true';
  field.addEventListener('sf-input-lookup-create', (event) => {
    const {text, respond} = event.detail;
    respond(new Promise((resolve) => {
      setTimeout(() => resolve(text.length < 2
        ? {error: '레이블 이름은 두 글자로 합니다.'}
        : {value: `tag-${Date.now()}`, label: text, icon: 'sell'}), 500);
    }));
  });
};

initializeCreateExample();
