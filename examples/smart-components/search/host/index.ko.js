// simai.search-port 호스트가 서버처럼 메모리에서 응답합니다. 모든 기능을 선언하므로 검색어 제안과 넓은 화면의 미리 보기 패널도 표시됩니다.
const search = document.getElementById('search-host');
const status = document.getElementById('search-host-status');
const pages = [
  {id: 'table-frame', group: 'pages', title: '프레임 안의 표', path: '유틸리티 › 표', kind: 'page', url: '#table-frame', icon: 'table', words: '반곡선 프레임 안에서 스크롤되는 표.'},
  {id: 'data-view', group: 'pages', title: '데이터 표', path: 'SIMAI Pro › 데이터', kind: 'page', url: '#data-view', icon: 'dataset', words: '정렬, 필터링 및 행 선택.'},
  {id: 'theme', group: 'commands', title: '주제를 변경', kind: 'action', icon: 'contrast', shortcut: 'T'},
];
const scopes = [{id: 'pages', label: '페이지'}, {id: 'commands', label: '팀들'}];
let recent = ['스프레드시트'];

search.addEventListener('sf-search-navigate', (event) => {
  event.preventDefault();
  status.textContent = `선택됨: ${event.detail.href || event.detail.action}`;
});

customElements.whenDefined('sf-search').then(() => search.connectPort({
  port: 'simai.search-port',
  version: '1.0.0',
  capabilities: ['scopes', 'recent', 'popular', 'actions', 'preview', 'spelling'],
  async raise(intent, payload) {
    if (intent === 'query.change') {
      const query = payload.query.toLowerCase();
      const misspelt = query === '표';
      const results = pages.filter((page) => {
        if (misspelt) return page.kind === 'page';
        return query ? page.title.toLowerCase().includes(query.slice(0, 3)) : page.kind === 'action';
      });
      const data = {results: results.map(({words, ...result}) => result), echo: {query: payload.query, scope: payload.scope ?? null}, scopes, recent, popular: ['스프레드시트', '테마']};
      if (misspelt) data.correction = {query: '스프레드시트', total: 2};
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
