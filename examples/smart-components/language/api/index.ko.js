// select({value})는 클릭처럼 선택하고(reason은 "api") 적용 결과를 반환합니다. 거부 이유는 unknown, unchanged, disabled 또는 prevented입니다. toggleMenu()는 메뉴 및 검색 모양의 메뉴를 엽니다.

const initialize = async () => {
  await Promise.all(['sf-language', 'sf-button'].map((tag) => customElements.whenDefined(tag)));
  const picker = document.querySelector('#language-api');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  const prefix = 'language-api-select-';
  for (const button of document.querySelectorAll(`sf-button[id^="${prefix}"]`)) {
    const value = button.id.slice(prefix.length);
    button.onClick(() => {
      const result = picker.select({value});
      docara.example.log(`select({value: "${value}"})`, result);
    });
  }
  document.querySelector('#language-api-toggle')?.onClick((event) => {
    event.stopPropagation();
    picker.toggleMenu();
  });
};

initialize();
