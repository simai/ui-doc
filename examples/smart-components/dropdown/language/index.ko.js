// 설정 화면에서는 검색 가능한 언어 드롭다운을 폼 필드로 사용합니다. 언어 수 제한 없이 페이지가 선택한 값을 저장하고 적용합니다.
const initialize = async () => {
  const root = document.querySelector('[data-solution-language="dropdown"]');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';
  await customElements.whenDefined('sf-dropdown');
  const picker = root.querySelector('sf-dropdown');
  const result = root.querySelector('[data-language-result]');
  picker.addEventListener('change', (event) => {
    if (event.target !== picker || !picker.value) return;
    SF.language.use(picker.value);
    root.lang = picker.value;
    result.textContent = `페이지 언어: ${SF.language.current()} (${picker.triggerText})`;
  });
};

initialize();
