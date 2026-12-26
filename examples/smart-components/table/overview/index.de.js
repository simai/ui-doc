const initializeProjectsDataView = async () => {
  await customElements.whenDefined('sf-view-table');

  const table = document.querySelector('#projects-data-view');
  if (!table || table.dataset.exampleReady === 'true') return;

  table.dataset.exampleReady = 'true';
  table.setColumns([
    { key: 'name', label: 'Projekt' },
    { key: 'type', label: 'Typ' },
    { key: 'status', label: 'Status' },
  ]);
  table.setRows([
    { id: 'framework', name: 'SIMAI Framework', type: 'Frontend', status: 'In Entwicklung' },
    { id: 'docara', name: 'Docara', type: 'Dokumentation', status: 'Fertig' },
    { id: 'larena', name: 'Larena', type: 'Backend', status: 'In Entwicklung' },
  ]);
};

initializeProjectsDataView();
