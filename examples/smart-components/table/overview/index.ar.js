const initializeProjectsDataView = async () => {
  await customElements.whenDefined('sf-view-table');

  const table = document.querySelector('#projects-data-view');
  if (!table || table.dataset.exampleReady === 'true') return;

  table.dataset.exampleReady = 'true';
  table.setColumns([
    { key: 'name', label: 'المشروع' },
    { key: 'type', label: 'النوع' },
    { key: 'status', label: 'الحالة' },
  ]);
  table.setRows([
    { id: 'framework', name: 'SIMAI Framework', type: 'واجهة أمامية', status: 'قيد التطوير' },
    { id: 'docara', name: 'Docara', type: 'توثيق', status: 'جاهز' },
    { id: 'larena', name: 'Larena', type: 'واجهة خلفية', status: 'قيد التطوير' },
  ]);
};

initializeProjectsDataView();
