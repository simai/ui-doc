// select({value}) elige como una prensa hace (razón "api") y responde a lo que hizo: aplicado, o rechazado con desconocido, inalterado, desactivado o evitado. toggleMenu() abre el menú del menú y buscar.

const initialize = async () => {
  await Promise.all(['sf-language', 'sf-button'].map((tag) => customElements.whenDefined(tag)));
  const picker = document.querySelector('#language-api');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  const prefix = 'language-api-select-';
  for (const button of document.querySelectorAll(`sf-button[id^="${prefix}"]`)) {
    const value = button.id.slice(prefix.length);
    button.onClick(() => {
      const result = picker.select({value});
      docara.example.log(`select({value: "${value}"})`, result);
    });
  }
  document.querySelector('#language-api-toggle')?.onClick((event) => {
    event.stopPropagation();
    picker.toggleMenu();
  });
};

initialize();
