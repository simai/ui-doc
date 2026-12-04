const initializeProjectsList = async () => {
  await customElements.whenDefined('sf-view-table');

  const table = document.querySelector('#projects-list-view');
  if (!table || table.dataset.exampleReady === 'true') return;

  table.dataset.exampleReady = 'true';
  table.setColumns([
    { key: 'name', label: 'Project', role: 'title' },
    { key: 'owner', label: 'Assignee', priority: 3 },
    { key: 'type', label: 'Type', priority: 2 },
    { key: 'status', label: 'Status', priority: 1 },
  ]);
  table.setRows([
    { id: 'framework', name: 'SIMAI Framework', owner: 'UI team', type: 'Frontend', status: 'In development' },
    { id: 'docara', name: 'Docara', owner: 'Documentation team', type: 'Documentation', status: 'Ready' },
    { id: 'larena', name: 'Larena', owner: 'Platform team', type: 'Backend', status: 'In development' },
  ]);
};

initializeProjectsList();
