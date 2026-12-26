const MANY = ['카탈로그', '배송', '서비스', '회사 소개', '연락처', '게시글', '주식', '거래소', '휴가', '보증']
  .map((label, i) => ({id: i ? 'm' + i : 'catalog', label, href: '#m' + i}));
customElements.whenDefined('sf-menu').then(() => document.getElementById('many-menu').setAttribute('items', JSON.stringify(MANY)));
