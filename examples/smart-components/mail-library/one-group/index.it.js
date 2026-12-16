const library = document.getElementById('mail-library-one-group');
library.groups = [{id: 'basics', title: 'Base'}];
library.items = [
  {type: 'heading', title: 'Titolo', purpose: 'Messaggio principale dell’email', icon: 'title', group: 'basics'},
  {type: 'text', title: 'Testo', purpose: 'Uno o due paragrafi', icon: 'notes', group: 'basics'},
];
