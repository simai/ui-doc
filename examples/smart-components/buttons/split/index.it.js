// Il testo attiva l’azione più frequente. La freccia apre il menu delle azioni secondarie, che non ripete l’azione principale.
const initializeSplitButtons = async () => {
  await customElements.whenDefined('sf-button');
  const add = document.querySelector('#button-split-add');
  const save = document.querySelector('#button-split-save');
  if (!add || add.dataset.exampleReady === 'true') return;
  add.dataset.exampleReady = 'true';
  add.menu = [
    {id: 'section', text: 'Aggiungi sezione', icon: 'create_new_folder'},
    {id: 'import', text: 'Carica file', icon: 'upload_file'},
  ];
  save.menu = [
    {id: 'save-copy', text: 'Salva come copia', icon: 'file_copy'},
    {id: 'save-draft', text: 'Salva la bozza', icon: 'draft'},
  ];
};

initializeSplitButtons();
