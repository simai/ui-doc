// Dans les réglages, le choix de langue est une liste déroulante avec recherche.
// La page applique et enregistre la langue choisie.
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
    result.textContent = `Langue de la page: ${SF.language.current()} (${picker.triggerText})`;
  });
};

initialize();
