const library = document.getElementById('mail-library-nothing-found');
library.groups = [{id: 'basics', title: 'Base'}, {id: 'commerce', title: 'Produits'}];
library.items = [
  {type: 'heading', title: 'Titre', purpose: 'Message principal du courriel', icon: 'title', group: 'basics'},
  {type: 'price', title: 'Prix', purpose: 'Prix et ancien prix', icon: 'sell', group: 'commerce'},
];
