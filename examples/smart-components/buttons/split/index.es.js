// En un botón dividido, la etiqueta ejecuta la acción frecuente y la flecha abre las demás opciones. El menú omite la acción principal.
const initializeSplitButtons = async () => {
  await customElements.whenDefined('sf-button');
  const add = document.querySelector('#button-split-add');
  const save = document.querySelector('#button-split-save');
  if (!add || add.dataset.exampleReady === 'true') return;
  add.dataset.exampleReady = 'true';
  add.menu = [
    {id: 'section', text: 'Añadir sección', icon: 'create_new_folder'},
    {id: 'import', text: 'Importar desde un archivo', icon: 'upload_file'},
  ];
  save.menu = [
    {id: 'save-copy', text: 'Guardar como copia', icon: 'file_copy'},
    {id: 'save-draft', text: 'Guardar borrador', icon: 'draft'},
  ];
};

initializeSplitButtons();
