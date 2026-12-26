// 첫 번째 필드는 직접 지정한 값을, 두 번째는 비어 있는 동안 적용되는 상속 색을 표시합니다.
const initializeColourExample = async () => {
  const status = document.getElementById('colour-status');
  if (!status || status.dataset.exampleReady === 'true') return;
  status.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-input-color');
  for (const colour of document.querySelectorAll('#brand-colour, #accent-colour')) {
    colour.addEventListener('change', (event) => {
      // 빈 값만 테마를 따릅니다. 같은 색을 직접 지정해도 상속 상태가 아닙니다.
      const {name, value} = event.detail;
      status.textContent = value ? `${name}: ${value}` : `${name}: 상속`;
    });
  }
};

initializeColourExample();
