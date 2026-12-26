// El host local proporciona los bloques con las etiquetas del usuario. El elemento solo comunica la selección.
const library = document.getElementById('mail-library-overview');
const status = document.getElementById('mail-library-overview-status');
const header = {family: 'header', title: 'Cabecera', current: 'header-logo', items: [
  {type: 'header-logo', title: 'Logotipo', purpose: 'Logotipo centrado', icon: 'image'},
  {type: 'header-band', title: 'Franja', purpose: 'Franja de color con logotipo', icon: 'view_carousel'},
]};
library.groups = [{id: 'basics', title: 'Base'}, {id: 'commerce', title: 'Productos'}];
library.items = [
  {type: 'heading', title: 'Título', purpose: 'La idea principal del correo', icon: 'title', group: 'basics'},
  {type: 'text', title: 'Texto', purpose: 'Uno o dos párrafos', icon: 'notes', group: 'basics'},
  {type: 'price', title: 'Precio', purpose: 'Precio actual y anterior', icon: 'sell', group: 'commerce'},
];
library.places = [header];
library.addEventListener('sf-mail-library-add', (event) => {
  status.textContent = `Bloque añadido: ${event.detail.type}`;
});
library.addEventListener('sf-mail-library-replace', (event) => {
  library.places = [{...header, current: event.detail.type}];
  status.textContent = `Cabecera: ${event.detail.type}`;
});
