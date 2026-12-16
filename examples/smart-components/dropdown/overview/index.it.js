// change identifica la voce scelta. Per leggere lo stato corrente usa value e gli altri dati esposti dal componente.
const initializeViewPicker = async () => {
  const picker = document.getElementById('view-picker');
  const output = document.getElementById('view-picker-output');
  if (!picker || !output || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-dropdown');
  picker.addEventListener('change', (event) => {
    if (event.target !== picker) return;
    output.value = picker.value
      ? `Presentazione: ${picker.triggerText} (${picker.value})`
      : 'Nessuna vista selezionata';
  });
};

initializeViewPicker();
