const initializeProjectsDataView = async () => {
  await customElements.whenDefined('sf-view-table');

  const table = document.querySelector('#projects-data-view');
  if (!table || table.dataset.exampleReady === 'true') return;

  table.dataset.exampleReady = 'true';
  table.setColumns([
    { key: 'name', label: 'Project' },
    { key: 'type', label: 'Type' },
    { key: 'status', label: 'Status' },
  ]);
  table.setRows([
    { id: 'framework', name: 'SIMAI Framework', type: 'Frontend', status: 'In development' },
    { id: 'docara', name: 'Docara', type: 'Documentation', status: 'Ready' },
    { id: 'larena', name: 'Larena', type: 'Backend', status: 'In development' },
  ]);
};

initializeProjectsDataView();
