// En mode datetime, la valeur suit le format yyyy-mm-ddThh:mm. L’événement change fournit aussi le mode et l’heure seule.
const initializeDatetime = async () => {
  const picker = document.getElementById('datepicker-datetime');
  const output = document.getElementById('datepicker-datetime-output');
  if (!picker || !output || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-input-date');
  picker.addEventListener('change', (event) => {
    if (event.target !== picker) return;
    const {value, time} = event.detail;
    output.value = value ? `Valeur : ${value} (heure ${time || 'aucune sélection'})` : 'Aucune valeur sélectionnée';
  });
};

initializeDatetime();
