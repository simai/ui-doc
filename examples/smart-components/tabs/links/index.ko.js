// 모든 탭에 href가 있어 행이 링크 목록이 됩니다. 현재 탭에는 aria-current="page"가 설정됩니다.
(async () => {
  await customElements.whenDefined('sf-tabs');
  document.querySelector('#tabs-links')?.setItems([
    {key: 'main', label: '주문', href: '#order-main'},
    {key: 'goods', label: '상품', count: 3, href: '#order-goods'},
    {key: 'delivery', label: '배송', href: '#order-delivery'},
    {key: 'history', label: '이력', href: '#order-history'},
  ]);
})();
