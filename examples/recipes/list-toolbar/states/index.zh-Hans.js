(async () => {
  await customElements.whenDefined('sf-button');
  document.querySelector('#many-views').menu = [
    '全部商品', '我的草稿', '缺货', '十一月折扣', '新品', '价格高于 2,000 卢布', '无图片', '无描述', '茶壶和茶具',
  ].map((text, index) => ({id: 'v' + index, text}));
})();
