// En una página de configuración, el idioma es un campo de formulario: un menú desplegable con búsqueda contiene cualquier número de idiomas. La página guarda la elección y la aplica.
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
    result.textContent = `Idioma de la página: ${SF.language.current()} (${picker.triggerText})`;
  });
};

initialize();
