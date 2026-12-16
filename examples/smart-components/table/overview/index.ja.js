const initializeProjectsDataView = async () => {
  await customElements.whenDefined('sf-view-table');

  const table = document.querySelector('#projects-data-view');
  if (!table || table.dataset.exampleReady === 'true') return;

  table.dataset.exampleReady = 'true';
  table.setColumns([
    { key: 'name', label: 'プロジェクト' },
    { key: 'type', label: '型' },
    { key: 'status', label: '状態' },
  ]);
  table.setRows([
    { id: 'framework', name: 'SIMAI Framework', type: 'Frontend', status: '発展' },
    { id: 'docara', name: 'Docara', type: 'ドキュメント', status: '準備完了です' },
    { id: 'larena', name: 'Larena', type: 'Backend', status: '発展' },
  ]);
};

initializeProjectsDataView();
