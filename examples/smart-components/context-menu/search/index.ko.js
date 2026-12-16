// 메뉴의 search는 행 위에 검색 필드를 배치합니다. 필드는 고정되고 행만 아래에서 스크롤됩니다. 선택한 도시는 행 배경으로 표시합니다.

const CITIES = [
  '모스크바', '상트페테르부르크', '노보시비르스크', '예카테린부르크', '카잔', '니즈니노브고로드',
  '첼랴빈스크', '사마라', '옴스크', '로스토프나도누', '우파', '크라스노야르스크',
  'Voronezh', '페름', '볼고그라드', '크라스노다', '사라토프', '티멘',
];

const initialize = async () => {
  await customElements.whenDefined('sf-menu-context');
  const demo = document.querySelector('[data-context-menu-demo="search"]');
  if (!demo || demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const anchor = demo.querySelector('[data-menu-anchor]');
  const label = demo.querySelector('[data-menu-city]');
  const menu = demo.querySelector('sf-menu-context');
  let current = '카잔';

  const rows = () => CITIES.map((city) => ({id: city, text: city, kind: 'radio', checked: city === current}));
  menu.search = {placeholder: '도시 검색', empty: '검색 결과가 없습니다'};
  menu.entries = rows();

  menu.addEventListener('sf-menu-context-select', (event) => {
    current = event.detail.id;
    label.textContent = `도시: ${current}`;
    menu.entries = rows();
    docara.example.log('sf-menu-context-select', {id: event.detail.id});
  });
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
};

initialize();
