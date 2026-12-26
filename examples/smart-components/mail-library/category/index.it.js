const library = document.getElementById('mail-library-category');
library.groups = [{id: 'basics', title: 'Base'}, {id: 'commerce', title: 'Prodotti'}];
library.items = [
  {type: 'heading', title: 'Titolo', purpose: 'Messaggio principale dell’email', icon: 'title', group: 'basics'},
  {type: 'price', title: 'Prezzo', purpose: 'Prezzo attuale e precedente', icon: 'sell', group: 'commerce'},
  {type: 'product', title: 'Prodotto', purpose: 'Foto, nome e pulsante', icon: 'shopping_bag', group: 'commerce'},
];
