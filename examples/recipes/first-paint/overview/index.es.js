(async () => {
  const MENU = [
    {id: 'dash', label: 'Resumen', icon: 'dashboard', href: '#dash'},
    {id: 'news', label: 'Noticias', icon: 'newspaper', href: '#news', current: true},
    {id: 'pages', label: 'Páginas', icon: 'description', href: '#pages'},
    {id: 'shop', label: 'Tienda', icon: 'storefront', href: '#shop'},
    {id: 'files', label: 'Archivos', icon: 'folder', href: '#files'},
    {id: 'users', label: 'Usuarios', icon: 'group', href: '#users'},
  ];
  const ROWS = [
    {id: '1', icon: 'newspaper', text: 'Rebajas de otoño: descuentos de hasta el 30 %', supporting: 'Publicado · 14 de noviembre · Ana Costa'},
    {id: '2', icon: 'newspaper', text: 'Nuevos tés oolong de Fujian', supporting: 'Borrador · 13 de noviembre · Sergio Ibáñez'},
    {id: '3', icon: 'newspaper', text: 'Horario durante los festivos', supporting: 'Publicado · 10 de noviembre · Ana Costa'},
    {id: '4', icon: 'newspaper', text: 'Cómo preparar té pu-erh', supporting: 'Publicado · 2 de noviembre · Irene Costa'},
  ];
  const TILES = [['24', 'publicado'], ['3', 'borradores'], ['1 240', 'visitas semanales']];
  await Promise.all(['sf-menu', 'sf-list', 'sf-button', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const menu = $('#admin-menu');
  const tiles = $('#tiles');
  const place = $('#list-place');
  const list = $('#news');
  const refresh = $('#refresh');
  let timer = 0;

  // El servidor entrega el menú en el primer fotograma, por lo que no necesita esqueleto.
  menu.items = MENU;
  menu.addEventListener('sf-menu-navigate', (event) => event.preventDefault());

  const skeletonTiles = () => {
    tiles.setAttribute('aria-busy', 'true');
    tiles.innerHTML = TILES.map(() => '<sf-skeleton kind="rounded" width="100%" height="var(--sf-e1)" aria-hidden="true"></sf-skeleton>').join('');
  };
  const realTiles = () => {
    tiles.removeAttribute('aria-busy');
    tiles.innerHTML = TILES.map(([value, label]) => `<div class="news-tile"><span class="text-2 weight-medium">${value}</span><span class="text-1/2 color-on-surface-variant">${label}</span></div>`).join('');
  };
  const firstFrame = () => {
    place.querySelector('sf-empty-state')?.remove();
    list.hidden = false;
    list.items = [];
    list.setAttribute('loading', '');
    skeletonTiles();
  };
  const empty = (kind, heading, text) => {
    list.hidden = true;
    const state = document.createElement('sf-empty-state');
    state.setAttribute('kind', kind);
    state.setAttribute('size', '1/2');
    state.setAttribute('heading', heading);
    state.setAttribute('text', text);
    place.append(state);
  };
  const load = (ms, then) => {
    clearTimeout(timer);
    firstFrame();
    refresh.setAttribute('loading', '');
    timer = setTimeout(() => {
      refresh.removeAttribute('loading');
      list.removeAttribute('loading');
      list.items = ROWS;
      realTiles();
      then?.();
    }, ms);
  };
  const show = (speed) => {
    clearTimeout(timer);
    if (speed === 'first') { firstFrame(); return; }
    if (speed === 'fast') load(300);
    if (speed === 'slow') load(3000);
    if (speed === 'error') load(1200, () => { tiles.replaceChildren(); empty('error', 'No se han podido cargar las noticias', 'El servidor no ha respondido en 30 segundos.'); });
    if (speed === 'empty') load(600, () => { tiles.replaceChildren(); empty('first-use', 'Aún no hay noticias', 'La primera noticia aparecerá en el sitio en cuanto se publique.'); });
  };
  refresh.addEventListener('click', () => load(1500));
  $('#speed').addEventListener('sf-button-group-change', (event) => show(event.detail?.value ?? 'fast'));
  show('fast');
})();
