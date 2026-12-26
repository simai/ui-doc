// simai.search-port のホストが、メモリからサーバーとして応答する。すべての機能を宣言し、ウィンドウでは補正が表示され、ワイドスクリーンではプレビュー Pane が表示される。
const search = document.getElementById('search-host');
const status = document.getElementById('search-host-status');
const pages = [
  {id: 'table-frame', group: 'pages', title: 'フレーム内にテーブル', path: 'ユーティリティ › テーブル', kind: 'page', url: '#table-frame', icon: 'table', words: '丸い枠のテーブルで、横にスクロールできます。'},
  {id: 'data-view', group: 'pages', title: 'データテーブル', path: 'SIMAI Pro › データ', kind: 'page', url: '#data-view', icon: 'dataset', words: '並べ替え、フィルタ、行の選択。'},
  {id: 'theme', group: 'commands', title: 'テーマを変更する', kind: 'action', icon: 'contrast', shortcut: 'T'},
];
const scopes = [{id: 'pages', label: 'ページ'}, {id: 'commands', label: 'コマンド'}];
let recent = ['テーブル'];

search.addEventListener('sf-search-navigate', (event) => {
  event.preventDefault();
  status.textContent = `選択されました: ${event.detail.href || event.detail.action}`;
});

customElements.whenDefined('sf-search').then(() => search.connectPort({
  port: 'simai.search-port',
  version: '1.0.0',
  capabilities: ['scopes', 'recent', 'popular', 'actions', 'preview', 'spelling'],
  async raise(intent, payload) {
    if (intent === 'query.change') {
      const query = payload.query.toLowerCase();
      const misspelt = query === 'テブル';
      const results = pages.filter((page) => {
        if (misspelt) return page.kind === 'page';
        return query ? page.title.toLowerCase().includes(query.slice(0, 3)) : page.kind === 'action';
      });
      const data = {results: results.map(({words, ...result}) => result), echo: {query: payload.query, scope: payload.scope ?? null}, scopes, recent, popular: ['テーブル', 'テーマ']};
      if (misspelt) data.correction = {query: 'テーブル', total: 2};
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
