// O evento change informa a data como aparece no campo (formattedValue) e no formato que o servidor recebe, YYYY-MM-DD (value).
const initializeMeetingDate = async () => {
  const picker = document.getElementById('meeting-date');
  const output = document.getElementById('meeting-date-output');
  if (!picker || !output || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-input-date');
  picker.addEventListener('change', (event) => {
    if (event.target !== picker) return;
    const {value, formattedValue} = event.detail;
    output.value = value ? `Seleção: ${formattedValue} (${value})` : 'Nenhuma data selecionada';
  });
};

initializeMeetingDate();
