// 示例图片来自文档素材集 D22，保存在示例旁。
customElements.whenDefined('sf-input-choice').then(() => {
  document.getElementById('template').setAttribute('items', JSON.stringify([
    {value: 'shop', label: '商城', caption: '商品目录、购物车、支付', image: 'assets/document-07-16x9.svg'},
    {value: 'corp', label: '企业网站', caption: '服务、项目、联系方式', image: 'assets/document-08-16x9.svg'},
    {value: 'docs', label: '文档', caption: '支持搜索和目录的文章', image: 'assets/document-06-16x9.svg'}]));
});
