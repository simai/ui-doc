const library = document.getElementById('mail-library-category');
library.groups = [{id: 'basics', title: '基礎'}, {id: 'commerce', title: '商品'}];
library.items = [
  {type: 'heading', title: '見出し', purpose: '手紙の主な考え方', icon: 'title', group: 'basics'},
  {type: 'price', title: '価格', purpose: '価格と古い価格', icon: 'sell', group: 'commerce'},
  {type: 'product', title: '商品', purpose: '写真、名前、ボタン', icon: 'shopping_bag', group: 'commerce'},
];
