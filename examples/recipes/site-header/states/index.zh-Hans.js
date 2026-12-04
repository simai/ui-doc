const MANY = ['产品目录', '配送', '服务', '关于我们', '联系我们', '文章', '促销活动', '批发采购', '加入我们', '保修']
  .map((label, i) => ({id: i ? 'm' + i : 'catalog', label, href: '#m' + i}));
customElements.whenDefined('sf-menu').then(() => document.getElementById('many-menu').setAttribute('items', JSON.stringify(MANY)));
