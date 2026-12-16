// Nelle impostazioni, la lingua è un campo del modulo. L’elenco con ricerca mostra i nomi nativi e restituisce il codice della lingua scelta.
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
    result.textContent = `Lingua della pagina: ${SF.language.current()} (${picker.triggerText})`;
  });
};

initialize();
