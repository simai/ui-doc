// L’arabe se lit de droite à gauche. Le sélectionner définit dir="rtl"
// sur <html> dans le cadre et aligne la ligne ci-dessous à droite. change indique
// déjà le sens d’écriture dans detail.dir avant l’application du changement.

const TEXT = {
  fr: 'Le texte de la page commence au bord initial.',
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
