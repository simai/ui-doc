// Scegliendo l’arabo, il componente imposta dir="rtl" su <html> nel riquadro e la riga si allinea a destra. L’evento change espone la direzione in detail.dir prima di applicarla.

const TEXT = {
  it: 'Il testo della pagina si allinea al margine iniziale.',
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
