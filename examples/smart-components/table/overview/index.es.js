const initializeProjectsDataView = async () => {
  await customElements.whenDefined('sf-view-table');

  const table = document.querySelector('#projects-data-view');
  if (!table || table.dataset.exampleReady === 'true') return;

  table.dataset.exampleReady = 'true';
  table.setColumns([
    { key: 'name', label: 'Proyecto' },
    { key: 'type', label: 'Tipo' },
    { key: 'status', label: 'Estado' },
  ]);
  table.setRows([
    { id: 'framework', name: 'SIMAI Framework', type: 'Frontend', status: 'En desarrollo' },
    { id: 'docara', name: 'Docara', type: 'Documentación', status: 'Lista' },
    { id: 'larena', name: 'Larena', type: 'Backend', status: 'En desarrollo' },
  ]);
};

initializeProjectsDataView();
