// 此 simai.search-port 宿主从内存返回结果，模拟服务器响应。它声明全部功能，因此可以显示拼写建议，并在宽屏上显示预览面板。
const search = document.getElementById('search-host');
const status = document.getElementById('search-host-status');
const pages = [
  {id: 'table-frame', group: 'pages', title: '带边框的表格', path: '工具类 › 表格', kind: 'page', url: '#table-frame', icon: 'table', words: '带圆角边框的表格，可横向滚动。'},
  {id: 'data-view', group: 'pages', title: '数据表格', path: 'SIMAI Pro › 数据', kind: 'page', url: '#data-view', icon: 'dataset', words: '排序、筛选和行选择。'},
  {id: 'theme', group: 'commands', title: '切换主题', kind: 'action', icon: 'contrast', shortcut: 'T'},
];
const scopes = [{id: 'pages', label: '页面'}, {id: 'commands', label: '命令'}];
let recent = ['表格'];

search.addEventListener('sf-search-navigate', (event) => {
  event.preventDefault();
  status.textContent = `已选择：${event.detail.href || event.detail.action}`;
});

customElements.whenDefined('sf-search').then(() => search.connectPort({
  port: 'simai.search-port',
  version: '1.0.0',
  capabilities: ['scopes', 'recent', 'popular', 'actions', 'preview', 'spelling'],
  async raise(intent, payload) {
    if (intent === 'query.change') {
      const query = payload.query.toLowerCase();
      const misspelt = query === '表咯';
      const results = pages.filter((page) => {
        if (misspelt) return page.kind === 'page';
        return query ? page.title.toLowerCase().includes(query.slice(0, 3)) : page.kind === 'action';
      });
      const data = {results: results.map(({words, ...result}) => result), echo: {query: payload.query, scope: payload.scope ?? null}, scopes, recent, popular: ['表格', '主题']};
      if (misspelt) data.correction = {query: '表格', total: 2};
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
