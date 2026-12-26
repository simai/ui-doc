const at = (daysAgo, h, m) => { const d = new Date(); d.setDate(d.getDate() - daysAgo); d.setHours(h, m, 0, 0); return d.toISOString(); };
const FEW = [
  {id: 'm2', text: 'ليلى بلال', supporting: 'عقد التوريد لشهر ديسمبر', avatar: {text: 'ل ب'}, count: 3, date: at(0, 11, 20)},
  {id: 'm3', text: 'المساعد Pro', supporting: 'يتطلب الطلب ردًا № 4417', avatar: {icon: 'smart_toy'}, badge: {text: 'بانتظار الرد', tone: 'warning'}, date: at(0, 9, 5)},
  {id: 'm4', text: 'عمر سعيد', supporting: 'التقرير السنوي', avatar: {text: 'ع س'}, count: 1, date: at(1, 18, 40)}];
customElements.whenDefined('sf-list').then(() => document.querySelectorAll('sf-list[data-list="few"]').forEach((list) => { list.items = FEW; }));
