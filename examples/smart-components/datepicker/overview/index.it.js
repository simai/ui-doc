// change riporta la data scelta in due formati: come appare nel campo
// (formattedValue) e nel formato YYYY-MM-DD (value) utilizzato dal server.
const initializeMeetingDate = async () => {
  const picker = document.getElementById('meeting-date');
  const output = document.getElementById('meeting-date-output');
  if (!picker || !output || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-input-date');
  picker.addEventListener('change', (event) => {
    if (event.target !== picker) return;
    const {value, formattedValue} = event.detail;
    output.value = value ? `Selezione: ${formattedValue} (${value})` : 'Data non selezionata';
  });
};

initializeMeetingDate();
