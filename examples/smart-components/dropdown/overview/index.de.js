// change meldet den aktivierten Eintrag. value und triggerText enthalten die aktuelle Auswahl.
// Ereignisse verschachtelter Felder werden anhand ihres Ziels ausgefiltert.
const initializeViewPicker = async () => {
  const picker = document.getElementById('view-picker');
  const output = document.getElementById('view-picker-output');
  if (!picker || !output || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-dropdown');
  picker.addEventListener('change', (event) => {
    if (event.target !== picker) return;
    output.value = picker.value
      ? `Ansicht: ${picker.triggerText} (${picker.value})`
      : 'Keine Ansicht ausgewählt';
  });
};

initializeViewPicker();
