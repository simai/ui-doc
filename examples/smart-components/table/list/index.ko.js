const initializeProjectsList = async () => {
  await customElements.whenDefined('sf-view-table');

  const table = document.querySelector('#projects-list-view');
  if (!table || table.dataset.exampleReady === 'true') return;

  table.dataset.exampleReady = 'true';
  table.setColumns([
    { key: 'name', label: '프로젝트', role: 'title' },
    { key: 'owner', label: '담당자', priority: 3 },
    { key: 'type', label: '종류', priority: 2 },
    { key: 'status', label: '상태', priority: 1 },
  ]);
  table.setRows([
    { id: 'framework', name: 'SIMAI Framework', owner: '인터페이스 팀', type: '프런트엔드', status: '개발 중' },
    { id: 'docara', name: 'Docara', owner: '문서 팀', type: '문서', status: '준비 완료' },
    { id: 'larena', name: 'Larena', owner: '플랫폼 팀', type: '백엔드', status: '개발 중' },
  ]);
};

initializeProjectsList();
