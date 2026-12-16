// 結果はサイトから来ます。このプロバイダーは、メモリ内の小さなリストから応答します。静的インデックスのようにです。実際のサイトはインデックスまたはAPIを取得します。
const data = {
  "groups": [
    {
      "id": "pages",
      "label": "ページ"
    },
    {
      "id": "components",
      "label": "コンポーネント"
    },
    {
      "id": "actions",
      "label": "行動"
    }
  ],
  "popular": [
    "テーブル",
    "テーマ",
    "ボタン"
  ],
  "items": [
    {
      "id": "buttons",
      "group": "components",
      "title": "ボタン",
      "path": [
        "スマートコンポーネント",
        "行動"
      ],
      "href": "/ja/smart/actions/buttons/",
      "icon": "smart_button"
    },
    {
      "id": "pagination",
      "group": "components",
      "title": "ページネーション",
      "path": [
        "スマートコンポーネント",
        "ナビゲーション"
      ],
      "href": "/ja/smart/navigation/pagination/",
      "icon": "last_page"
    },
    {
      "id": "contents",
      "group": "components",
      "title": "目次",
      "path": [
        "スマートコンポーネント",
        "ナビゲーション"
      ],
      "href": "/ja/smart/navigation/contents/",
      "icon": "toc"
    },
    {
      "id": "table",
      "group": "pages",
      "title": "フレーム内にテーブル",
      "path": [
        "ユーティリティ",
        "テーブル"
      ],
      "href": "/ja/utilities/tables/table-frame/",
      "icon": "table",
      "text": "スクロールフレーム"
    },
    {
      "id": "themes",
      "group": "pages",
      "title": "ダークテーマ",
      "path": [
        "基本",
        "色"
      ],
      "href": "/ja/guide/colour/all-tokens/",
      "icon": "contrast",
      "text": "テーマカラー"
    },
    {
      "id": "quick-start",
      "group": "pages",
      "title": "スムーズなスタート",
      "path": [
        "ガイド",
        "導入"
      ],
      "href": "/ja/guide/introduction/quick-start/",
      "icon": "rocket_launch",
      "text": "接続 cdn npm"
    },
    {
      "id": "theme",
      "group": "actions",
      "title": "テーマを変更する",
      "path": "チーム",
      "action": "theme",
      "icon": "contrast",
      "shortcut": "⇧⌘L"
    },
    {
      "id": "copy-link",
      "group": "actions",
      "title": "ページのリンクをコピーする",
      "path": "チーム",
      "action": "copy-link",
      "icon": "link"
    }
  ]
};

const words = (text) => String(text ?? '').toLowerCase();
const provider = async (query) => {
  const q = words(query).trim();
  if (!q) return {groups: data.groups, popular: data.popular, items: data.items.filter((item) => item.action)};
  const items = data.items.filter((item) => q.split(/\s+/).every((word) => words([item.title, item.path, item.text].flat().join(' ')).includes(word)));
  return {groups: data.groups, popular: data.popular, items};
};

const initialize = async () => {
  await customElements.whenDefined('sf-search');
  const search = document.querySelector('#search-overview');
  if (!search || search.dataset.exampleReady === 'true') return;
  search.dataset.exampleReady = 'true';
  search.provider = provider;
  const status = document.querySelector('#search-overview-status');
  search.addEventListener('sf-search-navigate', (event) => {
    // この例では、ページ内で表示されるだけです。選択を報告するだけで、その選択に従いません。
    event.preventDefault();
    if (status) status.textContent = event.detail.action
      ? `アクションが選択されました: ${event.detail.action}.`
      : `ページが選ばれました: ${event.detail.href}.`;
  });
};

initialize();
