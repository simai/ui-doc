const ALL = [
  {value: 'forms', label: 'Forms', caption: 'Requests and feedback'},
  {value: 'blog', label: 'Articles', caption: 'Feed and categories'},
  {value: 'search', label: 'Search', caption: 'Across the site'},
  {value: 'seo', label: 'SEO', caption: 'Meta tags and sitemap'},
  {value: 'crm', label: 'Bitrix24', caption: 'Send requests to CRM'},
  {value: '1c', label: '1C', caption: 'Products and inventory'},
  {value: 'pay', label: 'Payment', caption: 'YuKassa, Faster Payments System'},
  {value: 'delivery', label: 'Shipping', caption: 'CDEK and Russian Post'},
  {value: 'reviews', label: 'Reviews', caption: 'Moderated'}];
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
    more.setAttribute('text', `Show all ${ALL.length}`);
  };
  choice.addEventListener('change', (event) => { picked = [].concat(event.detail.value ?? []); });
  more.addEventListener('click', () => {
    draw(true);
    requestAnimationFrame(() => choice.querySelectorAll('input')[FIRST]?.focus());
  });
  draw(false);
});
