// Im Modus datetime lautet der Wert yyyy-mm-ddThh:mm. change
// enthält zusätzlich den Modus und die Uhrzeit allein.
const initializeDatetime = async () => {
  const picker = document.getElementById('datepicker-datetime');
  const output = document.getElementById('datepicker-datetime-output');
  if (!picker || !output || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-input-date');
  picker.addEventListener('change', (event) => {
    if (event.target !== picker) return;
    const {value, time} = event.detail;
    output.value = value ? `Bedeutung: ${value} (Zeit ${time || 'nicht ausgewählt'})` : 'Bedeutung nicht ausgewählt';
  });
};

initializeDatetime();
