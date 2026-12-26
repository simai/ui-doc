const library = document.getElementById('mail-library-one-group');
library.groups = [{id: 'basics', title: 'Grundelemente'}];
library.items = [
  {type: 'heading', title: 'Überschrift', purpose: 'Kernaussage der E-Mail', icon: 'title', group: 'basics'},
  {type: 'text', title: 'Text', purpose: 'Ein oder zwei Absätze', icon: 'notes', group: 'basics'},
];
