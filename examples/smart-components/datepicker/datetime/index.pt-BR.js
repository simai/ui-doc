// No modo datetime, o valor segue o formato yyyy-mm-ddThh:mm. O evento change também informa o modo e a hora separadamente.
const initializeDatetime = async () => {
  const picker = document.getElementById('datepicker-datetime');
  const output = document.getElementById('datepicker-datetime-output');
  if (!picker || !output || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-input-date');
  picker.addEventListener('change', (event) => {
    if (event.target !== picker) return;
    const {value, time} = event.detail;
    output.value = value ? `Valor: ${value} (hora: ${time || 'não selecionada'})` : 'Nenhum valor selecionado';
  });
};

initializeDatetime();
