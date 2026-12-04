const library = document.getElementById('mail-library-one-group');
library.groups = [{id: 'basics', title: '기본'}];
library.items = [
  {type: 'heading', title: '제목', purpose: '메일의 주요 내용', icon: 'title', group: 'basics'},
  {type: 'text', title: '텍스트', purpose: '한두 단락', icon: 'notes', group: 'basics'},
];
