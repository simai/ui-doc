// L’événement change fournit la date affichée dans le champ (formattedValue) et la date ISO YYYY-MM-DD à transmettre au serveur (value).
const initializeMeetingDate = async () => {
  const picker = document.getElementById('meeting-date');
  const output = document.getElementById('meeting-date-output');
  if (!picker || !output || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-input-date');
  picker.addEventListener('change', (event) => {
    if (event.target !== picker) return;
    const {value, formattedValue} = event.detail;
    output.value = value ? `Sélection : ${formattedValue} (${value})` : 'Aucune date sélectionnée';
  });
};

initializeMeetingDate();
