const initializeProjectsList = async () => {
  const template = document.querySelector('#projects-list-template');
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

  const table = document.querySelector('#projects-list-view');
  if (!table || table.dataset.exampleReady === 'true') return;

  table.dataset.exampleReady = 'true';
  table.setColumns([
    { key: 'name', label: '项目', role: 'title' },
    { key: 'owner', label: '负责人', priority: 3 },
    { key: 'type', label: '类型', priority: 2 },
    { key: 'status', label: '状态', priority: 1 },
  ]);
  table.setRows([
    { id: 'framework', name: 'SIMAI Framework', owner: '界面团队', type: '前端', status: '开发中' },
    { id: 'docara', name: 'Docara', owner: '文档团队', type: '文档', status: '已就绪' },
    { id: 'larena', name: 'Larena', owner: '平台团队', type: '后端', status: '开发中' },
  ]);
};

initializeProjectsList();
