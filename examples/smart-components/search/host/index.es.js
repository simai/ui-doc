// Una multitud de simai.search-port, respondiendo de la memoria como un servidor lo haría. Anuncia cada capacidad, por lo que la ventana muestra la corrección y, en una pantalla amplia, el panel de vista previa.
const search = document.getElementById('search-host');
const status = document.getElementById('search-host-status');
const pages = [
  {id: 'table-frame', group: 'pages', title: 'Tabla con borde', path: 'Utilidades › Tablas', kind: 'page', url: '#table-frame', icon: 'table', words: 'Tabla en marco redondeado, desplazamiento horizontal.'},
  {id: 'data-view', group: 'pages', title: 'Tablas de datos', path: 'SIMAI Pro › Datos', kind: 'page', url: '#data-view', icon: 'dataset', words: 'Orden, filtros y selección de filas.'},
  {id: 'theme', group: 'commands', title: 'Cambiar tema', kind: 'action', icon: 'contrast', shortcut: 'T'},
];
const scopes = [{id: 'pages', label: 'Páginas'}, {id: 'commands', label: 'Comandos'}];
let recent = ['tabla'];

search.addEventListener('sf-search-navigate', (event) => {
  event.preventDefault();
  status.textContent = `Seleccionado: ${event.detail.href || event.detail.action}`;
});

customElements.whenDefined('sf-search').then(() => search.connectPort({
  port: 'simai.search-port',
  version: '1.0.0',
  capabilities: ['scopes', 'recent', 'popular', 'actions', 'preview', 'spelling'],
  async raise(intent, payload) {
    if (intent === 'query.change') {
      const query = payload.query.toLowerCase();
      const misspelt = query === 'tabla';
      const results = pages.filter((page) => {
        if (misspelt) return page.kind === 'page';
        return query ? page.title.toLowerCase().includes(query.slice(0, 3)) : page.kind === 'action';
      });
      const data = {results: results.map(({words, ...result}) => result), echo: {query: payload.query, scope: payload.scope ?? null}, scopes, recent, popular: ['tabla', 'tema']};
      if (misspelt) data.correction = {query: 'tabla', total: 2};
      return {answer: 'applied', sequence: payload.sequence, data};
    }
    if (intent === 'result.preview') {
      const page = pages.find((entry) => entry.id === payload.id);
      return {answer: 'applied', sequence: payload.sequence, data: {preview: {id: payload.id, title: page?.title ?? null, path: page?.path ?? null, text: page?.words ?? null}}};
    }
    if (intent === 'recent.forget') {
      recent = recent.filter((entry) => entry !== payload.query);
      return {answer: 'applied', data: {recent}};
    }
    if (intent === 'recent.clear') {
      recent = [];
      return {answer: 'applied', data: {recent}};
    }
    if (intent === 'result.open' || intent === 'action.run') return {answer: 'applied', data: {recent}};
    return {answer: 'unavailable', reason: 'intent-unknown'};
  },
}));
