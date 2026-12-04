const initializeProjectsList = async () => {
  await customElements.whenDefined('sf-view-table');

  const table = document.querySelector('#projects-list-view');
  if (!table || table.dataset.exampleReady === 'true') return;

  table.dataset.exampleReady = 'true';
  table.setColumns([
    { key: 'name', label: 'Proyecto', role: 'title' },
    { key: 'owner', label: 'Responsable', priority: 3 },
    { key: 'type', label: 'Tipo', priority: 2 },
    { key: 'status', label: 'Estado', priority: 1 },
  ]);
  table.setRows([
    { id: 'framework', name: 'SIMAI Framework', owner: 'Equipo de interfaz', type: 'Frontend', status: 'En desarrollo' },
    { id: 'docara', name: 'Docara', owner: 'Equipo de documentación', type: 'Documentación', status: 'Lista' },
    { id: 'larena', name: 'Larena', owner: 'Equipo de plataforma', type: 'Backend', status: 'En desarrollo' },
  ]);
};

initializeProjectsList();
