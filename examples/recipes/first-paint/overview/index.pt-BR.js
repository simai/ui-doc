(async () => {
  const MENU = [
    {id: 'dash', label: 'Visão geral', icon: 'dashboard', href: '#dash'},
    {id: 'news', label: 'Notícias', icon: 'newspaper', href: '#news', current: true},
    {id: 'pages', label: 'Páginas', icon: 'description', href: '#pages'},
    {id: 'shop', label: 'Loja', icon: 'storefront', href: '#shop'},
    {id: 'files', label: 'Arquivos', icon: 'folder', href: '#files'},
    {id: 'users', label: 'Usuários', icon: 'group', href: '#users'},
  ];
  const ROWS = [
    {id: '1', icon: 'newspaper', text: 'Venda: até 30% de desconto', supporting: 'Publicado · 14 de novembro · Ana Costa'},
    {id: '2', icon: 'newspaper', text: 'Novos oolongs de Fujian', supporting: 'Projeto · 13 de novembro · Sergey Ivanov'},
    {id: '3', icon: 'newspaper', text: 'Horário de abertura', supporting: 'Publicado · 10 de novembro · Ana Costa'},
    {id: '4', icon: 'newspaper', text: 'Como preparar pu-erh', supporting: 'Publicado · 2 de novembro · Irina Kotova'},
  ];
  const TILES = [['24', 'Publicado'], ['3', 'rascunhos'], ['1,240', 'views esta semana']];
  await Promise.all(['sf-menu', 'sf-list', 'sf-button', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const menu = $('#admin-menu');
  const tiles = $('#tiles');
  const place = $('#list-place');
  const list = $('#news');
  const refresh = $('#refresh');
  let timer = 0;

  // O servidor renderiza o menu no primeiro quadro, por isso não precisa de esqueleto.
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
    if (speed === 'error') load(1200, () => { tiles.replaceChildren(); empty('error', 'Não podia carregar a notícia', 'O servidor não respondeu em 30 segundos.'); });
    if (speed === 'empty') load(600, () => { tiles.replaceChildren(); empty('first-use', 'Nenhuma notícia ainda', 'Seu primeiro artigo aparecerá no site assim que você publicá-lo.'); });
  };
  refresh.addEventListener('click', () => load(1500));
  $('#speed').addEventListener('sf-button-group-change', (event) => show(event.detail?.value ?? 'fast'));
  show('fast');
})();
