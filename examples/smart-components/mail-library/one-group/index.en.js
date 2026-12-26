const library = document.getElementById('mail-library-one-group');
library.groups = [{id: 'basics', title: 'Base'}];
library.items = [
  {type: 'heading', title: 'Heading', purpose: 'The main message of the email', icon: 'title', group: 'basics'},
  {type: 'text', title: 'Text', purpose: 'A paragraph or two', icon: 'notes', group: 'basics'},
];
