// 検索機能付きのメニュー：メニュー内の検索では、検索フィールドが行の上に表示されます。フィールドはその場所を維持しながら、行はその下の領域でスクロールします。選択された都市は、該当行の背景色で強調されます。

const CITIES = [
  '東京', '横浜', '名古屋', '札幌', '大阪', '神戸',
  '福岡', '仙台', '京都', '広島', '奈良', '新潟',
  'ヴォロニツェ', 'ペルム', 'ヴォルゴグラード', 'クルンダーロー', 'サラトフ', 'チュメン',
];

const initialize = async () => {
  await customElements.whenDefined('sf-menu-context');
  const demo = document.querySelector('[data-context-menu-demo="search"]');
  if (!demo || demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const anchor = demo.querySelector('[data-menu-anchor]');
  const label = demo.querySelector('[data-menu-city]');
  const menu = demo.querySelector('sf-menu-context');
  let current = '大阪';

  const rows = () => CITIES.map((city) => ({id: city, text: city, kind: 'radio', checked: city === current}));
  menu.search = {placeholder: '都市を検索', empty: '見つかりませんでした'};
  menu.entries = rows();

  menu.addEventListener('sf-menu-context-select', (event) => {
    current = event.detail.id;
    label.textContent = `都市: ${current}`;
    menu.entries = rows();
    docara.example.log('sf-menu-context-select', {id: event.detail.id});
  });
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
};

initialize();
