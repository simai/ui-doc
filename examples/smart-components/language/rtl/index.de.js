// Arabisch setzt dir="rtl". Der Text beginnt dann rechts. detail.dir enthält die neue Schreibrichtung bereits vor dem Wechsel.
const TEXT = {
  de: 'Der Seitentext beginnt am logischen Zeilenanfang.',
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
    text.textContent = TEXT[event.detail.value] ?? TEXT.de;
    text.lang = event.detail.value;
  });
};

initialize();
