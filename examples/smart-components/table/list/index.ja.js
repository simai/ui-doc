const initializeProjectsList = async () => {
  await customElements.whenDefined('sf-view-table');

  const table = document.querySelector('#projects-list-view');
  if (!table || table.dataset.exampleReady === 'true') return;

  table.dataset.exampleReady = 'true';
  table.setColumns([
    { key: 'name', label: 'プロジェクト', role: 'title' },
    { key: 'owner', label: '担当者', priority: 3 },
    { key: 'type', label: '型', priority: 2 },
    { key: 'status', label: '状態', priority: 1 },
  ]);
  table.setRows([
    { id: 'framework', name: 'SIMAI Framework', owner: 'インターフェイスチーム', type: 'Frontend', status: '発展' },
    { id: 'docara', name: 'Docara', owner: 'ドキュメンタリーチーム', type: 'ドキュメント', status: '準備完了です' },
    { id: 'larena', name: 'Larena', owner: 'プラットフォームチーム', type: 'Backend', status: '発展' },
  ]);
};

initializeProjectsList();
