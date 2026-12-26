// アラビア語は右から左へ書かれます：その選択は、このフレームの<html>要素にdir="rtl"を設定し、その下の行は右端から開始されます。changeは、何らかの変更が行われる前に、詳細なdir情報を持つdirを更新します。

const TEXT = {
  ja: 'ページのテキストは、最初の端から始まります。',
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
