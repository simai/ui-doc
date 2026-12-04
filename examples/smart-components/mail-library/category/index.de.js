const library = document.getElementById('mail-library-category');
library.groups = [{id: 'basics', title: 'Grundelemente'}, {id: 'commerce', title: 'Produkte'}];
library.items = [
  {type: 'heading', title: 'Überschrift', purpose: 'Kernaussage der E-Mail', icon: 'title', group: 'basics'},
  {type: 'price', title: 'Preis', purpose: 'Aktueller und früherer Preis', icon: 'sell', group: 'commerce'},
  {type: 'product', title: 'Produkt', purpose: 'Foto, Name und Schaltfläche', icon: 'shopping_bag', group: 'commerce'},
];
