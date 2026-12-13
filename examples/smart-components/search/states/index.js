// A connected source that shows every state of the window by the word typed:
// «медленно» answers after three seconds (the rows fade, then «Поиск…»),
// «пусто» finds nothing (the empty state with popular queries), «ошибка»
// cannot answer (the error state with «Повторить»), «закрыто» refuses with
// forbidden (no access). Any other word finds the two pages.
const search = document.getElementById('search-states');
const pages = [
  {id: 'report-week', group: 'pages', title: 'Отчёт за неделю', path: 'Отчёты', kind: 'page', url: '#report-week', icon: 'bar_chart'},
  {id: 'report-month', group: 'pages', title: 'Отчёт за месяц', path: 'Отчёты', kind: 'page', url: '#report-month', icon: 'bar_chart'},
];
const wait = (ms, signal) => new Promise((resolve) => {
  const timer = setTimeout(resolve, ms);
  signal?.addEventListener('abort', () => { clearTimeout(timer); resolve(); }, {once: true});
});

search.addEventListener('sf-search-navigate', (event) => event.preventDefault());

customElements.whenDefined('sf-search').then(() => search.connectPort({
  port: 'simai.search-port',
  version: '1.0.0',
  capabilities: ['popular'],
  async raise(intent, payload, {signal} = {}) {
    if (intent === 'query.change') {
      const query = payload.query.trim().toLowerCase();
      if (query === 'ошибка') return {answer: 'unavailable', reason: 'host-down', sequence: payload.sequence};
      if (query === 'закрыто') return {answer: 'refused', reason: 'forbidden', sequence: payload.sequence};
      if (query === 'медленно') await wait(3000, signal);
      const results = query === 'пусто' ? [] : pages;
      return {answer: 'applied', sequence: payload.sequence, data: {results, echo: {query: payload.query, scope: null}, popular: ['отчёт', 'медленно']}};
    }
    if (intent === 'result.open') return {answer: 'applied', data: {}};
    return {answer: 'unavailable', reason: 'intent-unknown'};
  },
}));
