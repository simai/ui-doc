// مجموعة من simai.search-port ، الرد من الذاكرة كخادم. يعلن عن كل القدرة ، وبالتالي فإن النافذة تظهر التصحيح ، وعلى شاشة واسعة ، جزء المعاينة.
const search = document.getElementById('search-host');
const status = document.getElementById('search-host-status');
const pages = [
  {id: 'table-frame', group: 'pages', title: 'جدول داخل إطار', path: 'الأدوات المساعدة › الجداول', kind: 'page', url: '#table-frame', icon: 'table', words: 'طاولة مع حدود مدورة وتمرير أفقي.'},
  {id: 'data-view', group: 'pages', title: 'جداول البيانات', path: 'SIMAI Pro › البيانات', kind: 'page', url: '#data-view', icon: 'dataset', words: 'الفرز، الفلاتر، واختيار الصف.'},
  {id: 'theme', group: 'commands', title: 'تبديل السمة', kind: 'action', icon: 'contrast', shortcut: 'T'},
];
const scopes = [{id: 'pages', label: 'الصفحات'}, {id: 'commands', label: 'الأوامر والأوامر'}];
let recent = ['جدول بيانات'];

search.addEventListener('sf-search-navigate', (event) => {
  event.preventDefault();
  status.textContent = `العناصر المختارة: ${event.detail.href || event.detail.action}`;
});

customElements.whenDefined('sf-search').then(() => search.connectPort({
  port: 'simai.search-port',
  version: '1.0.0',
  capabilities: ['scopes', 'recent', 'popular', 'actions', 'preview', 'spelling'],
  async raise(intent, payload) {
    if (intent === 'query.change') {
      const query = payload.query.toLowerCase();
      const misspelt = query === 'تبل';
      const results = pages.filter((page) => {
        if (misspelt) return page.kind === 'page';
        return query ? page.title.toLowerCase().includes(query.slice(0, 3)) : page.kind === 'action';
      });
      const data = {results: results.map(({words, ...result}) => result), echo: {query: payload.query, scope: payload.scope ?? null}, scopes, recent, popular: ['جدول بيانات', 'السمة']};
      if (misspelt) data.correction = {query: 'جدول بيانات', total: 2};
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
