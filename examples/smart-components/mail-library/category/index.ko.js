const library = document.getElementById('mail-library-category');
library.groups = [{id: 'basics', title: '기본'}, {id: 'commerce', title: '상품'}];
library.items = [
  {type: 'heading', title: '제목', purpose: '메일의 주요 내용', icon: 'title', group: 'basics'},
  {type: 'price', title: '가격', purpose: '현재 가격과 이전 가격', icon: 'sell', group: 'commerce'},
  {type: 'product', title: '상품', purpose: '사진, 이름 및 버튼', icon: 'shopping_bag', group: 'commerce'},
];
