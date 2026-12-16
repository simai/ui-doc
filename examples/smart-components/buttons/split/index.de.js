// Der beschriftete Teil löst die Hauptaktion aus, der Pfeil öffnet ein Menü. Die Auswahl liefert id und entry.
const initializeSplitButtons = async () => {
  await customElements.whenDefined('sf-button');
  const add = document.querySelector('#button-split-add');
  const save = document.querySelector('#button-split-save');
  if (!add || add.dataset.exampleReady === 'true') return;
  add.dataset.exampleReady = 'true';
  add.menu = [
    {id: 'section', text: 'Bereich hinzufügen', icon: 'create_new_folder'},
    {id: 'import', text: 'Aus Datei laden', icon: 'upload_file'},
  ];
  save.menu = [
    {id: 'save-copy', text: 'Als Kopie speichern', icon: 'file_copy'},
    {id: 'save-draft', text: 'Entwurf speichern', icon: 'draft'},
  ];
};

initializeSplitButtons();
