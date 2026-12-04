// ホスト側での検索：search.remote はメニューのフィルタリングを自らの行に対して停止します。各クエリは sf-menu-context-search で渡され、detail.query に詳細情報が含まれます。ホストはサーバー（ここではリストとタイマー）に問い合わせを行い、見つかった結果を entries に記録します。送信されるのは最初の行のみで、サーバーが通常送信するようにしています。

const SITES = [
  'example.jp', 'shop.example.jp', 'blog.example.jp', 'docs.example.jp', 'help.example.jp',
  'portal.simai.ru', 'ui.simai.io', 'docara.simai.io', 'effects.simai.io', 'admin.simai.io',
  'kazan.example.jp', 'moscow.example.jp', 'spb.example.jp', 'novosibirsk.example.jp', 'ekb.example.jp',
  'news.example.com', 'store.example.com', 'careers.example.com', 'status.example.com', 'api.example.com',
];
const LIMIT = 6;

// ホストサーバー: 短い待ち時間後、クエリを含む行。
const findSites = (query) => new Promise((resolve) => {
  const text = query.trim().toLowerCase();
  const found = SITES.filter((site) => site.includes(text));
  setTimeout(() => resolve({total: found.length, sites: found.slice(0, LIMIT)}), 300);
});

// 見つからない場合、ホストは行を返さず、メニューはそのフィールド上で開き続け、自らの検索.emptyを表示します。
const rows = ({total, sites}, current) => [
  ...sites.map((site) => ({id: site, text: site, initials: site.slice(0, 2).toUpperCase(), kind: 'radio', checked: site === current})),
  ...(total > sites.length ? [{type: 'note', text: `${total} 件中 ${sites.length} 件を表示しています。検索条件を絞り込んでください。`}] : []),
];

const initialize = async () => {
  await customElements.whenDefined('sf-menu-context');
  const demo = document.querySelector('[data-context-menu-demo="host-search"]');
  if (!demo || demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const anchor = demo.querySelector('[data-menu-anchor]');
  const label = demo.querySelector('[data-menu-site]');
  const menu = demo.querySelector('sf-menu-context');
  let current = 'example.jp';
  let asked = 0;
  let last = await findSites('');

  menu.search = {placeholder: 'サイトを検索する', empty: '見つかりませんでした', remote: true};
  menu.entries = rows(last, current);

  menu.addEventListener('sf-menu-context-search', async (event) => {
    const query = event.detail.query;
    const ticket = ++asked;
    docara.example.log('sf-menu-context-search', {query});
    const answer = await findSites(query);
    if (ticket !== asked) return; // 応答待ちの間に新しい検索が始まった場合は結果を破棄します
    last = answer;
    menu.entries = rows(answer, current);
    docara.example.log('entries', `${answer.sites.length} / ${answer.total}`);
  });
  menu.addEventListener('sf-menu-context-select', (event) => {
    current = event.detail.id;
    label.textContent = `サイト: ${current}`;
    menu.entries = rows(last, current);
    docara.example.log('sf-menu-context-select', {id: event.detail.id});
  });
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
};

initialize();
