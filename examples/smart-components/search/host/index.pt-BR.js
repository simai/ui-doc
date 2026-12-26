// Um conjunto de simai.search-port, respondendo a partir da memória como um servidor. Ele anuncia todas as capacidades, então a janela exibe a correção e, em uma tela grande, o painel de prévia.
const search = document.getElementById('search-host');
const status = document.getElementById('search-host-status');
const pages = [
  {id: 'table-frame', group: 'pages', title: 'Tabela com moldura', path: 'Utilitários › Tabelas', kind: 'page', url: '#table-frame', icon: 'table', words: 'Tabela em quadro arredondado, rola horizontalmente.'},
  {id: 'data-view', group: 'pages', title: 'Tabelas de dados', path: 'SIMAI Pro › Dados', kind: 'page', url: '#data-view', icon: 'dataset', words: 'Ordenação, filtros e seleção de linhas.'},
  {id: 'theme', group: 'commands', title: 'Alterar tema', kind: 'action', icon: 'contrast', shortcut: 'T'},
];
const scopes = [{id: 'pages', label: 'Páginas'}, {id: 'commands', label: 'Comandos'}];
let recent = ['tabela'];

search.addEventListener('sf-search-navigate', (event) => {
  event.preventDefault();
  status.textContent = `Escolhido: ${event.detail.href || event.detail.action}`;
});

customElements.whenDefined('sf-search').then(() => search.connectPort({
  port: 'simai.search-port',
  version: '1.0.0',
  capabilities: ['scopes', 'recent', 'popular', 'actions', 'preview', 'spelling'],
  async raise(intent, payload) {
    if (intent === 'query.change') {
      const query = payload.query.toLowerCase();
      const misspelt = query === 'tabela';
      const results = pages.filter((page) => {
        if (misspelt) return page.kind === 'page';
        return query ? page.title.toLowerCase().includes(query.slice(0, 3)) : page.kind === 'action';
      });
      const data = {results: results.map(({words, ...result}) => result), echo: {query: payload.query, scope: payload.scope ?? null}, scopes, recent, popular: ['tabela', 'tema']};
      if (misspelt) data.correction = {query: 'tabela', total: 2};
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
