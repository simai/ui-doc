const ALL = [
  {value: 'forms', label: 'Formulários', caption: 'Pedidos e feedback'},
  {value: 'blog', label: 'Artigos', caption: 'Feed e categorias'},
  {value: 'search', label: 'Buscar', caption: 'Através do site'},
  {value: 'seo', label: 'SEO', caption: 'Meta tags e sitemap'},
  {value: 'crm', label: 'Bitrix24', caption: 'Enviar pedidos para CRM'},
  {value: '1c', label: '1C', caption: 'Produtos e inventário'},
  {value: 'pay', label: 'Pagamento', caption: 'YuKassa, Sistema de Pagamentos Mais Rápido'},
  {value: 'delivery', label: 'Entrega', caption: 'CDEK e Post russo'},
  {value: 'reviews', label: 'Revisões', caption: 'Moderado'}];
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
    more.setAttribute('text', `Mostrar tudo ${ALL.length}`);
  };
  choice.addEventListener('change', (event) => { picked = [].concat(event.detail.value ?? []); });
  more.addEventListener('click', () => {
    draw(true);
    requestAnimationFrame(() => choice.querySelectorAll('input')[FIRST]?.focus());
  });
  draw(false);
});
