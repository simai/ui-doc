// 이 페이지가 호스트입니다. 블록은 사용자 언어로
// 된 데이터이며 요소는 사용자가 무엇을 선택했는지만 알립니다.
const library = document.getElementById('mail-library-overview');
const status = document.getElementById('mail-library-overview-status');
const header = {family: 'header', title: '헤더', current: 'header-logo', items: [
  {type: 'header-logo', title: '로고', purpose: '가운데 정렬된 로고', icon: 'image'},
  {type: 'header-band', title: '배너', purpose: '로고가 있는 컬러 배너', icon: 'view_carousel'},
]};
library.groups = [{id: 'basics', title: '기본'}, {id: 'commerce', title: '상품'}];
library.items = [
  {type: 'heading', title: '제목', purpose: '메일의 주요 내용', icon: 'title', group: 'basics'},
  {type: 'text', title: '텍스트', purpose: '한두 단락', icon: 'notes', group: 'basics'},
  {type: 'price', title: '가격', purpose: '현재 가격과 이전 가격', icon: 'sell', group: 'commerce'},
];
library.places = [header];
library.addEventListener('sf-mail-library-add', (event) => {
  status.textContent = `블록을 추가했습니다: ${event.detail.type}`;
});
library.addEventListener('sf-mail-library-replace', (event) => {
  library.places = [{...header, current: event.detail.type}];
  status.textContent = `헤더: ${event.detail.type}`;
});
