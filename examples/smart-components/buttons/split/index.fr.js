// Dans un bouton scindé, le libellé déclenche l’action fréquente (press) et la flèche ouvre les autres actions. Le menu omet l’action principale.
const initializeSplitButtons = async () => {
  await customElements.whenDefined('sf-button');
  const add = document.querySelector('#button-split-add');
  const save = document.querySelector('#button-split-save');
  if (!add || add.dataset.exampleReady === 'true') return;
  add.dataset.exampleReady = 'true';
  add.menu = [
    {id: 'section', text: 'Ajouter une rubrique', icon: 'create_new_folder'},
    {id: 'import', text: 'Importer un fichier', icon: 'upload_file'},
  ];
  save.menu = [
    {id: 'save-copy', text: 'Enregistrer une copie', icon: 'file_copy'},
    {id: 'save-draft', text: 'Enregistrer le brouillon', icon: 'draft'},
  ];
};

initializeSplitButtons();
