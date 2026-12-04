// リソースリスト：このページがデータを保持し、リストが行を保持します。「検索」と「問題のあるもの」の切り替えで、同じ配列をフィルタリングします。結果がない場合、リストが空の状態を表示し、戻るための方法を提供します。行をクリックするとレコードが開く。「⋯」メニューは残りの操作を行います。ログの例は、ページが受信した内容を示します。
const sites = [
  {id: 's1', text: '北風ストア', supporting: 'nord-wind.ru · ショップ', icon: 'storefront', state: 'on'},
  {id: 's2', text: '企業サイト', supporting: 'simai.example · 会社案内', icon: 'language', state: 'on'},
  {id: 's3', text: '旅行ブログ', supporting: 'travel-notes.ru · ブログ', icon: 'article', state: 'on', badge: {text: '証明書', tone: 'warning'}},
  {id: 's4', text: '春のキャンペーンページ', supporting: 'spring.nord-wind.ru · ランディング', icon: 'campaign', state: 'off', badge: {text: '停止', tone: 'neutral'}},
  {id: 's5', text: 'APIドキュメント', supporting: 'docs.simai.example · ドキュメント', icon: 'menu_book', state: 'on'},
  {id: 's6', text: 'パートナーポータル', supporting: 'partners.simai.example · ポータル', icon: 'handshake', state: 'on', badge: {text: 'バックアップなし', tone: 'error'}},
  {id: 's7', text: 'ニュースアーカイブ 2024', supporting: 'news-2024.simai.example · ブログ', icon: 'article', state: 'off', badge: {text: '停止', tone: 'neutral'}},
  {id: 's8', text: 'プログラミングスクール', supporting: 'code-school.ru · コース', icon: 'school', state: 'on'},
  {id: 's9', text: '庭園カフェ', supporting: 'sadovaya.coffee · 会社案内', icon: 'local_cafe', state: 'on'},
];

// リストがスロットした空の状態を移動する際、最初のフレームを描画する直前に、数フレーム待つ方が、移動中に読み込むよりも適切です。
const settled = async (selector) => {
  for (let frame = 0; frame < 30; frame++) {
    const element = document.querySelector(selector);
    if (element) return element;
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
  return null;
};

const initialize = async () => {
  await Promise.all(['sf-list', 'sf-input', 'sf-segmented', 'sf-empty-state'].map((tag) => customElements.whenDefined(tag)));
  const list = document.querySelector('#sites');
  const search = document.querySelector('#sites-search');
  const state = document.querySelector('#sites-state');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';

  let query = '';
  let shown = 'all';
  const render = () => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const items = sites.filter((site) => (shown === 'all' || Boolean(site.badge))
      && words.every((word) => `${site.text} ${site.supporting}`.toLowerCase().includes(word)));
    // 停止したサイトは、停止する理由がない。メニューが狭くなる。
    list.setItems({items: items.map((site) => (site.state === 'off' ? {...site, actions: ['visit', 'copy']} : site)), options: {hasMore: false}});
  };

  list.actions = [
    {id: 'visit', text: 'サイトを開く', icon: 'open_in_new'},
    {id: 'copy', text: 'ドメインをコピーする', icon: 'content_copy'},
    {id: 'stop', text: '停止する', icon: 'pause_circle'},
  ];

  search.addEventListener('input', () => {
    query = String(search.value ?? '');
    render();
  });
  state.addEventListener('change', (event) => {
    shown = event.detail.value;
    render();
  });
  const empty = await settled('#sites-empty');
  empty.actions = [{id: 'reset', text: 'すべて表示', appearance: 'outline'}];
  empty.addEventListener('sf-empty-state-action', () => {
    query = '';
    shown = 'all';
    search.value = '';
    state.value = 'all';
    render();
  });
  list.addEventListener('sf-list-open', (event) => {
    list.selected = event.detail.id;
  });
  list.addEventListener('sf-list-apply', (event) => {
    if (event.detail.action !== 'stop') return;
    const site = sites.find((entry) => entry.id === event.detail.ids[0]);
    if (!site) return;
    site.state = 'off';
    site.badge = {text: '停止', tone: 'neutral'};
    render();
  });

  render();
};

initialize();
