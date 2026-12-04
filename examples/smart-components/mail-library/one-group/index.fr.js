const library = document.getElementById('mail-library-one-group');
library.groups = [{id: 'basics', title: 'Base'}];
library.items = [
  {type: 'heading', title: 'Titre', purpose: 'Message principal du courriel', icon: 'title', group: 'basics'},
  {type: 'text', title: 'Texte', purpose: 'Un ou deux paragraphes', icon: 'notes', group: 'basics'},
];
