// `change` nombre el elemento elegido; el elemento en sí responde a lo que está seleccionado ahora: `value` es el valor de la máquina, `triggerText` la etiqueta muestra el campo. Sólo se lee el evento del propio desplegable: un oyente de un antepasado también escucharía eventos nativos de los campos dentro de él.
const initializeViewPicker = async () => {
  const picker = document.getElementById('view-picker');
  const output = document.getElementById('view-picker-output');
  if (!picker || !output || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-dropdown');
  picker.addEventListener('change', (event) => {
    if (event.target !== picker) return;
    output.value = picker.value
      ? `Vista: ${picker.triggerText} (${picker.value})`
      : 'Vista no seleccionada';
  });
};

initializeViewPicker();
