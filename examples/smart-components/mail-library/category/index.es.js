const library = document.getElementById('mail-library-category');
library.groups = [{id: 'basics', title: 'Base'}, {id: 'commerce', title: 'Productos'}];
library.items = [
  {type: 'heading', title: 'Título', purpose: 'La idea principal del correo', icon: 'title', group: 'basics'},
  {type: 'price', title: 'Precio', purpose: 'Precio actual y anterior', icon: 'sell', group: 'commerce'},
  {type: 'product', title: 'Producto', purpose: 'Foto, nombre y botón', icon: 'shopping_bag', group: 'commerce'},
];
