// change enthält das gewählte Datum in zwei Formaten: wie im
// Feld angezeigt (formattedValue) und als YYYY-MM-DD für den Server (value).
const initializeMeetingDate = async () => {
  const picker = document.getElementById('meeting-date');
  const output = document.getElementById('meeting-date-output');
  if (!picker || !output || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-input-date');
  picker.addEventListener('change', (event) => {
    if (event.target !== picker) return;
    const {value, formattedValue} = event.detail;
    output.value = value ? `ausgewählt: ${formattedValue} (${value})` : 'Datum nicht ausgewählt';
  });
};

initializeMeetingDate();
