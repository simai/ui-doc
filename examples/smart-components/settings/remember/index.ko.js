// remember는 SF.Preferences의 sf-settings/docs-example 키에 값을 저장합니다. ‘다시 그리기’를 누르면 기존 요소를 선언된 초기값의 새 요소로 교체하고 저장된 값을 표시합니다.

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const place = document.querySelector('#settings-remember-place');
  const template = document.querySelector('#settings-remember-template');
  const stamp = async () => {
    place.replaceChildren(template.content.cloneNode(true));
    const fresh = place.querySelector('sf-settings');
    await fresh.whenRendered?.();
    return fresh;
  };
  await stamp();
  // sf-button이 내부 버튼으로 data-*를 전달하므로 이벤트 위임으로 클릭을 처리합니다.
  document.addEventListener('click', async (event) => {
    if (!event.target.closest('[data-redraw]')) return;
    const fresh = await stamp();
    docara.example.log('새로운 요소, values', fresh.values);
  });
};

initialize();
