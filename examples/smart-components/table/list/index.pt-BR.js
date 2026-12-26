const initializeProjectsList = async () => {
  await customElements.whenDefined('sf-view-table');

  const table = document.querySelector('#projects-list-view');
  if (!table || table.dataset.exampleReady === 'true') return;

  table.dataset.exampleReady = 'true';
  table.setColumns([
    { key: 'name', label: 'Projeto', role: 'title' },
    { key: 'owner', label: 'Responsável', priority: 3 },
    { key: 'type', label: 'Tipo', priority: 2 },
    { key: 'status', label: 'Estado', priority: 1 },
  ]);
  table.setRows([
    { id: 'framework', name: 'SIMAI Framework', owner: 'Equipe de interfaces', type: 'Frontend', status: 'Em desenvolvimento' },
    { id: 'docara', name: 'Docara', owner: 'Equipe de documentação', type: 'Documentação', status: 'Pronta' },
    { id: 'larena', name: 'Larena', owner: 'Equipe de plataforma', type: 'Backend', status: 'Em desenvolvimento' },
  ]);
};

initializeProjectsList();
