const initializeProjectsDataView = async () => {
  await customElements.whenDefined('sf-view-table');

  const table = document.querySelector('#projects-data-view');
  if (!table || table.dataset.exampleReady === 'true') return;

  table.dataset.exampleReady = 'true';
  table.setColumns([
    { key: 'name', label: 'Progetto' },
    { key: 'type', label: 'Tipo' },
    { key: 'status', label: 'Stato' },
  ]);
  table.setRows([
    { id: 'framework', name: 'SIMAI Framework', type: 'Frontend', status: 'In sviluppo' },
    { id: 'docara', name: 'Docara', type: 'Documentazione', status: 'Pronta' },
    { id: 'larena', name: 'Larena', type: 'Backend', status: 'In sviluppo' },
  ]);
};

initializeProjectsDataView();
