// O árabe é escrito da direita para a esquerda: escolhê-lo define dir="rtl" no elemento <html> dessa quadro, e a linha abaixo começa na borda direita. o parâmetro dir carrega a direção com detalhes antes de qualquer outra alteração.

const TEXT = {
  'pt-BR': 'O texto da página começa no bordo inicial.',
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
