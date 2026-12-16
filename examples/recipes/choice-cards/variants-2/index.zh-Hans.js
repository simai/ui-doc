const ALL = [
  {value: 'forms', label: '表单', caption: '申请和反馈'},
  {value: 'blog', label: '文章', caption: '信息流与分类'},
  {value: 'search', label: '搜索', caption: '全站搜索'},
  {value: 'seo', label: 'SEO', caption: '元标签和站点地图'},
  {value: 'crm', label: 'Bitrix24', caption: '申请同步到 CRM'},
  {value: '1c', label: '1C', caption: '商品与库存'},
  {value: 'pay', label: '支付', caption: 'YooKassa、扫码支付'},
  {value: 'delivery', label: '配送', caption: '快递和邮政'},
  {value: 'reviews', label: '评论', caption: '支持审核'}];
const FIRST = 6;
Promise.all(['sf-input-choice', 'sf-button'].map((t) => customElements.whenDefined(t))).then(() => {
  const choice = document.getElementById('modules');
  const more = document.getElementById('modules-all');
  let picked = ['forms', 'search', 'pay'];
  const draw = (all) => {
    const shown = all ? ALL : ALL.filter((item, i) => i < FIRST || picked.includes(item.value));
    choice.setAttribute('items', JSON.stringify(shown));
    choice.setAttribute('value', picked.join(','));
    more.hidden = all || shown.length === ALL.length;
    more.setAttribute('text', `显示全部 ${ALL.length} 项`);
  };
  choice.addEventListener('change', (event) => { picked = [].concat(event.detail.value ?? []); });
  more.addEventListener('click', () => {
    draw(true);
    requestAnimationFrame(() => choice.querySelectorAll('input')[FIRST]?.focus());
  });
  draw(false);
});
