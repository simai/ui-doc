const initializeProjectsList = async () => {
  await customElements.whenDefined('sf-view-table');

  const table = document.querySelector('#projects-list-view');
  if (!table || table.dataset.exampleReady === 'true') return;

  table.dataset.exampleReady = 'true';
  table.setColumns([
    { key: 'name', label: 'Projekt', role: 'title' },
    { key: 'owner', label: 'Verantwortlich', priority: 3 },
    { key: 'type', label: 'Typ', priority: 2 },
    { key: 'status', label: 'Status', priority: 1 },
  ]);
  table.setRows([
    { id: 'framework', name: 'SIMAI Framework', owner: 'UI-Team', type: 'Frontend', status: 'In Entwicklung' },
    { id: 'docara', name: 'Docara', owner: 'Dokumentationsteam', type: 'Dokumentation', status: 'Fertig' },
    { id: 'larena', name: 'Larena', owner: 'Plattformteam', type: 'Backend', status: 'In Entwicklung' },
  ]);
};

initializeProjectsList();
