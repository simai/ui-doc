const library = document.getElementById('mail-library-nothing-found');
library.groups = [{id: 'basics', title: 'الأساسيات'}, {id: 'commerce', title: 'المنتجات'}];
library.items = [
  {type: 'heading', title: 'عنوان', purpose: 'الفكرة الرئيسية للرسالة', icon: 'title', group: 'basics'},
  {type: 'price', title: 'السعر', purpose: 'السعر الحالي والسعر السابق', icon: 'sell', group: 'commerce'},
];
