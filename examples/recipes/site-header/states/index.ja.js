const MANY = ['カタログ', '配送', 'サービス', '会社情報', '連絡先', '記事', 'セール', '売り手', '休暇', '保証']
  .map((label, i) => ({id: i ? 'm' + i : 'catalog', label, href: '#m' + i}));
customElements.whenDefined('sf-menu').then(() => document.getElementById('many-menu').setAttribute('items', JSON.stringify(MANY)));
