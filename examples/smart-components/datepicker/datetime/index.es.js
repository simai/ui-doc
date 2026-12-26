// En el modo datetime el valor es yyyy-mm-ddThh:mm; el cambio también lleva el modo y el tiempo solo.
const initializeDatetime = async () => {
  const picker = document.getElementById('datepicker-datetime');
  const output = document.getElementById('datepicker-datetime-output');
  if (!picker || !output || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-input-date');
  picker.addEventListener('change', (event) => {
    if (event.target !== picker) return;
    const {value, time} = event.detail;
    output.value = value ? `Valor: ${value} (tiempo ${time || 'no seleccionado'})` : 'Valor no seleccionado';
  });
};

initializeDatetime();
