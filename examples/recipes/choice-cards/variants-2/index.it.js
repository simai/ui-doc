const ALL = [
  {value: 'forms', label: 'Forme', caption: 'Richieste e feedback'},
  {value: 'blog', label: 'Articoli', caption: 'Alimentazione e categorie'},
  {value: 'search', label: 'Cerca', caption: 'Attraverso il sito'},
  {value: 'seo', label: 'SEO', caption: 'Meta tag e mappa del sito'},
  {value: 'crm', label: 'Bitrix24', caption: 'Invia richieste al CRM'},
  {value: '1c', label: '1C', caption: 'Prodotti e inventario'},
  {value: 'pay', label: 'Pagamento', caption: 'YuKassa, Bonifico istantaneo'},
  {value: 'delivery', label: 'Spedizione', caption: 'CDEK e Poste Italiane'},
  {value: 'reviews', label: 'Recensioni', caption: 'Moderato'}];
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
    more.setAttribute('text', `Mostra tutti ${ALL.length}`);
  };
  choice.addEventListener('change', (event) => { picked = [].concat(event.detail.value ?? []); });
  more.addEventListener('click', () => {
    draw(true);
    requestAnimationFrame(() => choice.querySelectorAll('input')[FIRST]?.focus());
  });
  draw(false);
});
