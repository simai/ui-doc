// change indique l’entrée activée. L’élément fournit la sélection courante :
// value donne la valeur machine et triggerText le libellé affiché dans le champ.
// Seul l’événement du composant est traité ici. Sur un ancêtre, il faudrait
// aussi distinguer les événements natifs des champs qu’il contient.
const initializeViewPicker = async () => {
  const picker = document.getElementById('view-picker');
  const output = document.getElementById('view-picker-output');
  if (!picker || !output || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-dropdown');
  picker.addEventListener('change', (event) => {
    if (event.target !== picker) return;
    output.value = picker.value
      ? `Vue: ${picker.triggerText} (${picker.value})`
      : 'Aucune vue sélectionnée';
  });
};

initializeViewPicker();
