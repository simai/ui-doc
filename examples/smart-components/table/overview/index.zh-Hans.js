const initializeProjectsDataView = async () => {
  const template = document.querySelector('#projects-overview-template');
  if (!template) return;
  if (!window.SF?.language) {
    await new Promise(resolve => window.addEventListener('sf-loader-init', resolve, {once: true}));
  }
  await new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = new URL('../application/assets/table.zh-Hans.js', document.baseURI).href;
    script.onload = resolve;
    script.onerror = () => reject(new Error('无法加载数据视图的简体中文词条'));
    document.head.append(script);
  });
  template.replaceWith(template.content.cloneNode(true));
  await customElements.whenDefined('sf-view-table');

  const table = document.querySelector('#projects-data-view');
  if (!table || table.dataset.exampleReady === 'true') return;

  table.dataset.exampleReady = 'true';
  table.setColumns([
    { key: 'name', label: '项目' },
    { key: 'type', label: '类型' },
    { key: 'status', label: '状态' },
  ]);
  table.setRows([
    { id: 'framework', name: 'SIMAI Framework', type: '前端', status: '开发中' },
    { id: 'docara', name: 'Docara', type: '文档', status: '已就绪' },
    { id: 'larena', name: 'Larena', type: '后端', status: '开发中' },
  ]);
};

initializeProjectsDataView();
