const initializeProjectsList = async () => {
  await customElements.whenDefined('sf-view-table');

  const table = document.querySelector('#projects-list-view');
  if (!table || table.dataset.exampleReady === 'true') return;

  table.dataset.exampleReady = 'true';
  table.setColumns([
    { key: 'name', label: 'Progetto', role: 'title' },
    { key: 'owner', label: 'Responsabile', priority: 3 },
    { key: 'type', label: 'Tipo', priority: 2 },
    { key: 'status', label: 'Stato', priority: 1 },
  ]);
  table.setRows([
    { id: 'framework', name: 'SIMAI Framework', owner: 'Gruppo interfacce', type: 'Frontend', status: 'In sviluppo' },
    { id: 'docara', name: 'Docara', owner: 'Gruppo documentazione', type: 'Documentazione', status: 'Pronta' },
    { id: 'larena', name: 'Larena', owner: 'Gruppo piattaforma', type: 'Backend', status: 'In sviluppo' },
  ]);
};

initializeProjectsList();
