const initializeProjectsDataView = async () => {
  await customElements.whenDefined('sf-view-table');

  const table = document.querySelector('#projects-data-view');
  if (!table || table.dataset.exampleReady === 'true') return;

  table.dataset.exampleReady = 'true';
  table.setColumns([
    { key: 'name', label: 'Projet' },
    { key: 'type', label: 'Type' },
    { key: 'status', label: 'État' },
  ]);
  table.setRows([
    { id: 'framework', name: 'SIMAI Framework', type: 'Frontend', status: 'En développement' },
    { id: 'docara', name: 'Docara', type: 'Documentation', status: 'Prête' },
    { id: 'larena', name: 'Larena', type: 'Backend', status: 'En développement' },
  ]);
};

initializeProjectsDataView();
