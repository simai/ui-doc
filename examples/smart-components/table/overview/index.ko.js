const initializeProjectsDataView = async () => {
  await customElements.whenDefined('sf-view-table');

  const table = document.querySelector('#projects-data-view');
  if (!table || table.dataset.exampleReady === 'true') return;

  table.dataset.exampleReady = 'true';
  table.setColumns([
    { key: 'name', label: '프로젝트' },
    { key: 'type', label: '종류' },
    { key: 'status', label: '상태' },
  ]);
  table.setRows([
    { id: 'framework', name: 'SIMAI Framework', type: '프런트엔드', status: '개발 중' },
    { id: 'docara', name: 'Docara', type: '문서', status: '준비 완료' },
    { id: 'larena', name: 'Larena', type: '백엔드', status: '개발 중' },
  ]);
};

initializeProjectsDataView();
