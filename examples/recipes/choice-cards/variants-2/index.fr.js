const ALL = [
  {value: 'forms', label: 'Formulaires', caption: 'Demandes et retours'},
  {value: 'blog', label: 'Articles', caption: 'Fil et rubriques'},
  {value: 'search', label: 'Recherche', caption: 'Sur tout le site'},
  {value: 'seo', label: 'SEO', caption: 'Balises méta et plan du site'},
  {value: 'crm', label: 'Bitrix24', caption: 'Demandes dans CRM'},
  {value: '1c', label: '1Du', caption: 'Produits et stocks'},
  {value: 'pay', label: 'Paiement', caption: 'YuKassa, Virement instantané'},
  {value: 'delivery', label: 'Livraison', caption: 'Transporteur, poste'},
  {value: 'reviews', label: 'Avis', caption: 'Avec modération'}];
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
    more.setAttribute('text', `Afficher tout ${ALL.length}`);
  };
  choice.addEventListener('change', (event) => { picked = [].concat(event.detail.value ?? []); });
  more.addEventListener('click', () => {
    draw(true);
    requestAnimationFrame(() => choice.querySelectorAll('input')[FIRST]?.focus());
  });
  draw(false);
});
