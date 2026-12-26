const initializeProjectsDataView = async () => {
  await customElements.whenDefined('sf-view-table');

  const table = document.querySelector('#projects-data-view');
  if (!table || table.dataset.exampleReady === 'true') return;

  table.dataset.exampleReady = 'true';
  table.setColumns([
    { key: 'name', label: 'Projeto' },
    { key: 'type', label: 'Tipo' },
    { key: 'status', label: 'Estado' },
  ]);
  table.setRows([
    { id: 'framework', name: 'SIMAI Framework', type: 'Frontend', status: 'Em desenvolvimento' },
    { id: 'docara', name: 'Docara', type: 'Documentação', status: 'Pronta' },
    { id: 'larena', name: 'Larena', type: 'Backend', status: 'Em desenvolvimento' },
  ]);
};

initializeProjectsDataView();
