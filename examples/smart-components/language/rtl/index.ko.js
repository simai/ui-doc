// 아랍어를 선택하면 프레임의 <html>에 dir="rtl"을 지정하므로 아래 행이 오른쪽에서 시작합니다. 변경이 적용되기 전에 change의 detail.dir에 방향이 전달됩니다.

const TEXT = {
  ru: '페이지의 내용은 시작 부분부터 시작합니다..',
  en: 'The page text starts at the start edge.',
  ar: 'يبدأ نص الصفحة من الحافة الأولى.',
};

const initialize = async () => {
  await customElements.whenDefined('sf-language');
  const picker = document.querySelector('#language-rtl');
  const text = document.querySelector('#language-rtl-text');
  if (!picker || !text || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  picker.addEventListener('change', (event) => {
    text.textContent = TEXT[event.detail.value] ?? TEXT.en;
    text.lang = event.detail.value;
  });
};

initialize();
