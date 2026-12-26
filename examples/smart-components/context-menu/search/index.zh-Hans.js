// 在菜单上设置 search 会将搜索框置于列表上方；滚动结果时，输入框保持原位。当前城市以填充色标记。

const CITIES = [
  '北京', '上海', '广州', '深圳', '杭州', '南京',
  '成都', '苏州', '武汉', '西安', '长沙', '重庆',
  '青岛', '厦门', '福州', '济南', '天津', '无锡',
];

const initialize = async () => {
  await customElements.whenDefined('sf-menu-context');
  const demo = document.querySelector('[data-context-menu-demo="search"]');
  if (!demo || demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const anchor = demo.querySelector('[data-menu-anchor]');
  const label = demo.querySelector('[data-menu-city]');
  const menu = demo.querySelector('sf-menu-context');
  let current = '杭州';

  const rows = () => CITIES.map((city) => ({id: city, text: city, kind: 'radio', checked: city === current}));
  menu.search = {placeholder: '搜索城市', empty: '未找到结果'};
  menu.entries = rows();

  menu.addEventListener('sf-menu-context-select', (event) => {
    current = event.detail.id;
    label.textContent = `城市：${current}`;
    menu.entries = rows();
    docara.example.log('sf-menu-context-select', {id: event.detail.id});
  });
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
};

initialize();
