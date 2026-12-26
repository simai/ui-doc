const ALL = [
  {value: 'forms', label: 'Formularios', caption: 'Solicitudes y comentarios'},
  {value: 'blog', label: 'Artículos', caption: 'Noticias y categorías'},
  {value: 'search', label: 'Buscar', caption: 'En todo el sitio'},
  {value: 'seo', label: 'SEO', caption: 'Metaetiquetas y mapa del sitio'},
  {value: 'crm', label: 'Bitrix24', caption: 'Solicitudes en CRM'},
  {value: '1c', label: '1C', caption: 'Productos y existencias'},
  {value: 'pay', label: 'Pago', caption: 'YooKassa y transferencias inmediatas'},
  {value: 'delivery', label: 'Entrega', caption: 'Mensajería y Correos'},
  {value: 'reviews', label: 'Reseñas', caption: 'Con moderación'}];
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
    more.setAttribute('text', `Mostrar los ${ALL.length} módulos`);
  };
  choice.addEventListener('change', (event) => { picked = [...event.detail.values]; });
  more.addEventListener('click', () => {
    draw(true);
    requestAnimationFrame(() => choice.querySelectorAll('input')[FIRST]?.focus());
  });
  draw(false);
});
