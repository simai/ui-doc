const ALL = [
  {value: 'forms', label: 'フォーム', caption: '申請とお問い合わせ'},
  {value: 'blog', label: '記事', caption: 'フィードとカテゴリー'},
  {value: 'search', label: '検索', caption: 'サイト全体'},
  {value: 'seo', label: 'SEO', caption: 'メタタグとサイトマップ'},
  {value: 'crm', label: 'Bitrix24', caption: '問い合わせをCRMに登録'},
  {value: '1c', label: '1C', caption: '商品と在庫'},
  {value: 'pay', label: '支払い', caption: 'YooKassa、QRコード決済'},
  {value: 'delivery', label: '配送', caption: '宅配便、郵便'},
  {value: 'reviews', label: 'レビュー', caption: 'レビューの審査'}];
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
    more.setAttribute('text', `全${ALL.length}件を表示`);
  };
  choice.addEventListener('change', (event) => { picked = [].concat(event.detail.value ?? []); });
  more.addEventListener('click', () => {
    draw(true);
    requestAnimationFrame(() => choice.querySelectorAll('input')[FIRST]?.focus());
  });
  draw(false);
});
