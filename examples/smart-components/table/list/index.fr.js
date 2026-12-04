const initializeProjectsList = async () => {
  await customElements.whenDefined('sf-view-table');

  const table = document.querySelector('#projects-list-view');
  if (!table || table.dataset.exampleReady === 'true') return;

  table.dataset.exampleReady = 'true';
  table.setColumns([
    { key: 'name', label: 'Projet', role: 'title' },
    { key: 'owner', label: 'Responsable', priority: 3 },
    { key: 'type', label: 'Type', priority: 2 },
    { key: 'status', label: 'État', priority: 1 },
  ]);
  table.setRows([
    { id: 'framework', name: 'SIMAI Framework', owner: 'Équipe interfaces', type: 'Frontend', status: 'En développement' },
    { id: 'docara', name: 'Docara', owner: 'Équipe documentation', type: 'Documentation', status: 'Prête' },
    { id: 'larena', name: 'Larena', owner: 'Équipe plateforme', type: 'Backend', status: 'En développement' },
  ]);
};

initializeProjectsList();
