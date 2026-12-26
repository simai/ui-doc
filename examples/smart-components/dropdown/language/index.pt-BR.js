// Em uma página de configurações, o idioma é um campo do formulário: um dropdown com busca que pode conter qualquer número de idiomas. A página salva a escolha e aplica-a.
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
    result.textContent = `Idioma da página: ${SF.language.current()} (${picker.triggerText})`;
  });
};

initialize();
