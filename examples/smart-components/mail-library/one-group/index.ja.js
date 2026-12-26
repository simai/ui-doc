const library = document.getElementById('mail-library-one-group');
library.groups = [{id: 'basics', title: '基礎'}];
library.items = [
  {type: 'heading', title: '見出し', purpose: '手紙の主な考え方', icon: 'title', group: 'basics'},
  {type: 'text', title: 'テキスト', purpose: '段落または2', icon: 'notes', group: 'basics'},
];
