// Cette source en mémoire fournit des suggestions orthographiques et un aperçu sur grand écran.
const search = document.getElementById('search-host');
const status = document.getElementById('search-host-status');
const pages = [
  {id: 'table-frame', group: 'pages', title: 'Tableau avec bordure', path: 'Utilitaires › Tableaux', kind: 'page', url: '#table-frame', icon: 'table', words: 'Tableau à bordure arrondie et défilement horizontal.'},
  {id: 'data-view', group: 'pages', title: 'Tableaux de données', path: 'SIMAI Pro › Données', kind: 'page', url: '#data-view', icon: 'dataset', words: 'Tri, filtres et sélection des lignes.'},
  {id: 'theme', group: 'commands', title: 'Changer le thème', kind: 'action', icon: 'contrast', shortcut: 'T'},
];
const scopes = [{id: 'pages', label: 'Pages'}, {id: 'commands', label: 'Commandes'}];
let recent = ['tableau'];

search.addEventListener('sf-search-navigate', (event) => {
  event.preventDefault();
  status.textContent = `Sélection : ${event.detail.href || event.detail.action}`;
});

customElements.whenDefined('sf-search').then(() => search.connectPort({
  port: 'simai.search-port',
  version: '1.0.0',
  capabilities: ['scopes', 'recent', 'popular', 'actions', 'preview', 'spelling'],
  async raise(intent, payload) {
    if (intent === 'query.change') {
      const query = payload.query.toLowerCase();
      const misspelt = query === 'tbleau';
      const results = pages.filter((page) => {
        if (misspelt) return page.kind === 'page';
        return query ? page.title.toLowerCase().includes(query.slice(0, 3)) : page.kind === 'action';
      });
      const data = {results: results.map(({words, ...result}) => result), echo: {query: payload.query, scope: payload.scope ?? null}, scopes, recent, popular: ['tableau', 'thème']};
      if (misspelt) data.correction = {query: 'tableau', total: 2};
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
