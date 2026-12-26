// El árabe está escrito de derecha a izquierda: elegirlo establece dir="rtl" en este marco <html>, y la fila de abajo comienza en el borde derecho. change lleva la dirección en detalle.dir antes de que nada cambie.

const TEXT = {
  ru: 'El texto de la página comienza en el borde inicial.',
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
