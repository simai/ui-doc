const library = document.getElementById('mail-library-category');
library.groups = [{id: 'basics', title: 'Base'}, {id: 'commerce', title: 'Produits'}];
library.items = [
  {type: 'heading', title: 'Titre', purpose: 'Message principal du courriel', icon: 'title', group: 'basics'},
  {type: 'price', title: 'Prix', purpose: 'Prix et ancien prix', icon: 'sell', group: 'commerce'},
  {type: 'product', title: 'Produit', purpose: 'Photo, nom et bouton', icon: 'shopping_bag', group: 'commerce'},
];
