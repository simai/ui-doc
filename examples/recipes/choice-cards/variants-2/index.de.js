const ALL = [
  {value: 'forms', label: 'Formulare', caption: 'Anfragen und Feedback'},
  {value: 'blog', label: 'Artikel', caption: 'Feed und Rubriken'},
  {value: 'search', label: 'Suche', caption: 'Für die gesamte Website'},
  {value: 'seo', label: 'SEO', caption: 'Meta-Tags und Sitemap'},
  {value: 'crm', label: 'Bitrix24', caption: 'Anfragen im CRM'},
  {value: '1c', label: '1C', caption: 'Artikel und Lagerbestand'},
  {value: 'pay', label: 'Zahlung', caption: 'Zahlungsdienstleister und QR-Zahlung'},
  {value: 'delivery', label: 'Versand', caption: 'Kurier- und Postversand'},
  {value: 'reviews', label: 'Bewertungen', caption: 'Mit Moderation'}];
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
    more.setAttribute('text', `Alle ${ALL.length} anzeigen`);
  };
  choice.addEventListener('change', (event) => { picked = [].concat(event.detail.value ?? []); });
  more.addEventListener('click', () => {
    draw(true);
    requestAnimationFrame(() => choice.querySelectorAll('input')[FIRST]?.focus());
  });
  draw(false);
});
