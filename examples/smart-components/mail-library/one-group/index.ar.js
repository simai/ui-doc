const library = document.getElementById('mail-library-one-group');
library.groups = [{id: 'basics', title: 'الأساسيات'}];
library.items = [
  {type: 'heading', title: 'عنوان', purpose: 'الفكرة الرئيسية للرسالة', icon: 'title', group: 'basics'},
  {type: 'text', title: 'نص', purpose: 'فقرة أو فقرتان', icon: 'notes', group: 'basics'},
];
