const library = document.getElementById('mail-library-one-group');
library.groups = [{id: 'basics', title: 'Base'}];
library.items = [
  {type: 'heading', title: 'Título', purpose: 'La idea principal del correo', icon: 'title', group: 'basics'},
  {type: 'text', title: 'Texto', purpose: 'Uno o dos párrafos', icon: 'notes', group: 'basics'},
];
