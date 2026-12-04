// 页头包含返回路径、站点链接和更多操作菜单。编辑操作作用于整个详情区。
// 在宽屏上，历史记录与详情并排显示；在窄屏上，历史记录移到详情下方。
const initialize = async () => {
  await Promise.all(['sf-menu-context', 'sf-button-icon'].map((tag) => customElements.whenDefined(tag)));
  const anchor = document.querySelector('#record-more');
  const menu = document.querySelector('#record-menu');
  if (!menu || menu.dataset.exampleReady === 'true') return;
  menu.dataset.exampleReady = 'true';
  menu.entries = [
    {id: 'copy', text: '复制地址', icon: 'content_copy'},
    {id: 'stop', text: '停止网站', icon: 'pause_circle'},
    {type: 'separator'},
    {id: 'delete', text: '删除网站', icon: 'delete', danger: true},
  ];
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    docara.example.log('sf-menu-context-select', {id: event.detail.id});
  });
};

initialize();
