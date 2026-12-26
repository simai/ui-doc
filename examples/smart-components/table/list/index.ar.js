const initializeProjectsList = async () => {
  await customElements.whenDefined('sf-view-table');

  const table = document.querySelector('#projects-list-view');
  if (!table || table.dataset.exampleReady === 'true') return;

  table.dataset.exampleReady = 'true';
  table.setColumns([
    { key: 'name', label: 'المشروع', role: 'title' },
    { key: 'owner', label: 'المسؤول', priority: 3 },
    { key: 'type', label: 'النوع', priority: 2 },
    { key: 'status', label: 'الحالة', priority: 1 },
  ]);
  table.setRows([
    { id: 'framework', name: 'SIMAI Framework', owner: 'فريق الواجهات', type: 'واجهة أمامية', status: 'قيد التطوير' },
    { id: 'docara', name: 'Docara', owner: 'فريق التوثيق', type: 'توثيق', status: 'جاهز' },
    { id: 'larena', name: 'Larena', owner: 'فريق المنصة', type: 'واجهة خلفية', status: 'قيد التطوير' },
  ]);
};

initializeProjectsList();
