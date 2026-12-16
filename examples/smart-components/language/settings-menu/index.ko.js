// 읽기 설정의 언어 행입니다. sf-settings가 sf-settings-changed로 선택을 알리면 사이트가 해당 언어 페이지를 엽니다. 여기서는 이동할 위치를 아래에 표시합니다.

const WHERE = {
  ru: '페이지는 계속 러시아어로 표시됩니다.: /ru/…',
  en: '영문 버전이 출시될 예정입니다.: /en/…',
};

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  const result = document.querySelector('#language-settings-result');
  if (!result || result.dataset.exampleReady === 'true') return;
  result.dataset.exampleReady = 'true';
  document.addEventListener('sf-settings-changed', (event) => {
    if (event.detail?.id !== 'language') return;
    result.textContent = WHERE[event.detail.value] ?? '';
  });
};

initialize();
