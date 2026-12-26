// 选择阿拉伯语后，框架内的 <html> 使用 dir="rtl"，下方的文字从右侧开始；更改生效前，change 的 detail.dir 已包含书写方向。

const TEXT = {
  'zh-hans': '页面文字从行首开始。',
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
