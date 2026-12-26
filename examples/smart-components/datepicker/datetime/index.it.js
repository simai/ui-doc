// In modalità datetime il valore è yyyy-mm-ddThh:mm. L’evento change contiene anche
// la modalità e il solo orario.
const initializeDatetime = async () => {
  const picker = document.getElementById('datepicker-datetime');
  const output = document.getElementById('datepicker-datetime-output');
  if (!picker || !output || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-input-date');
  picker.addEventListener('change', (event) => {
    if (event.target !== picker) return;
    const {value, time} = event.detail;
    output.value = value ? `Valore: ${value} (Ora ${time || 'non selezionato'})` : 'Valore non selezionato';
  });
};

initializeDatetime();
