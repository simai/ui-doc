// Botões divididos: a parte com rótulo realiza a ação comum (clique), enquanto a seta abre as ações raras; a ação principal não é repetida no menu.
const initializeSplitButtons = async () => {
  await customElements.whenDefined('sf-button');
  const add = document.querySelector('#button-split-add');
  const save = document.querySelector('#button-split-save');
  if (!add || add.dataset.exampleReady === 'true') return;
  add.dataset.exampleReady = 'true';
  add.menu = [
    {id: 'section', text: 'Adicionar seção', icon: 'create_new_folder'},
    {id: 'import', text: 'Carregar a partir de um arquivo', icon: 'upload_file'},
  ];
  save.menu = [
    {id: 'save-copy', text: 'Salvar como cópia', icon: 'file_copy'},
    {id: 'save-draft', text: 'Manter o rascunho', icon: 'draft'},
  ];
};

initializeSplitButtons();
