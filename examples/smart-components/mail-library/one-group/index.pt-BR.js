const library = document.getElementById('mail-library-one-group');
library.groups = [{id: 'basics', title: 'Base.'}];
library.items = [
  {type: 'heading', title: 'Título', purpose: 'A principal ideia do e-mail.', icon: 'title', group: 'basics'},
  {type: 'text', title: 'Texto', purpose: 'Um ou dois parágrafos', icon: 'notes', group: 'basics'},
];
