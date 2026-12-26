// `change` lleva la fecha elegida dos veces: como se muestra en el campo (formattedValue) y como YYYY-MM-DD (valor), la forma que toma un servidor.
const initializeMeetingDate = async () => {
  const picker = document.getElementById('meeting-date');
  const output = document.getElementById('meeting-date-output');
  if (!picker || !output || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-input-date');
  picker.addEventListener('change', (event) => {
    if (event.target !== picker) return;
    const {value, formattedValue} = event.detail;
    output.value = value ? `Seleccionado: ${formattedValue} (${value})` : 'Fecha no seleccionada';
  });
};

initializeMeetingDate();
