const ALL = [
  {value: 'forms', label: '양식', caption: '신청 및 문의'},
  {value: 'blog', label: '게시글', caption: '피드 및 카테고리'},
  {value: 'search', label: '검색', caption: '사이트 전체'},
  {value: 'seo', label: 'SEO', caption: '메타 태그 및 사이트맵'},
  {value: 'crm', label: 'Bitrix24', caption: '신청을 전송할 곳: CRM'},
  {value: '1c', label: '1C', caption: '상품 및 재고'},
  {value: 'pay', label: '결제', caption: '유Kassa, 간편 계좌이체'},
  {value: 'delivery', label: '배송', caption: 'CDEK 및 우편 배송'},
  {value: 'reviews', label: '후기', caption: '검토 후 게시'}];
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
    more.setAttribute('text', `모두 보기 ${ALL.length}`);
  };
  choice.addEventListener('change', (event) => { picked = [].concat(event.detail.value ?? []); });
  more.addEventListener('click', () => {
    draw(true);
    requestAnimationFrame(() => choice.querySelectorAll('input')[FIRST]?.focus());
  });
  draw(false);
});
