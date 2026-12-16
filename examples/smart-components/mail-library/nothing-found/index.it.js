const library = document.getElementById('mail-library-nothing-found');
library.groups = [{id: 'basics', title: 'Base'}, {id: 'commerce', title: 'Prodotti'}];
library.items = [
  {type: 'heading', title: 'Titolo', purpose: 'Messaggio principale dell’email', icon: 'title', group: 'basics'},
  {type: 'price', title: 'Prezzo', purpose: 'Prezzo attuale e precedente', icon: 'sell', group: 'commerce'},
];
