const library = document.getElementById('mail-library-category');
library.groups = [{id: 'basics', title: 'Base.'}, {id: 'commerce', title: 'Produtos'}];
library.items = [
  {type: 'heading', title: 'Título', purpose: 'A principal ideia do e-mail.', icon: 'title', group: 'basics'},
  {type: 'price', title: 'Preço', purpose: 'Preço e preço antigo', icon: 'sell', group: 'commerce'},
  {type: 'product', title: 'Produto', purpose: 'Foto, nome e botão', icon: 'shopping_bag', group: 'commerce'},
];
