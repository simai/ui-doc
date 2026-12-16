const at = (daysAgo, h, m) => { const d = new Date(); d.setDate(d.getDate() - daysAgo); d.setHours(h, m, 0, 0); return d.toISOString(); };
const MANY = [
  {id: 'm1', text: 'الأخبار SIMAI', supporting: 'صدر إصدار جديد SIMAI Framework', avatar: {icon: 'campaign', shape: 'square'}, pinned: true, date: at(0, 8, 0)},
  {id: 'm2', text: 'ليلى بلال', supporting: 'عقد التوريد لشهر ديسمبر', avatar: {text: 'ل ب'}, count: 3, date: at(0, 11, 20)},
  {id: 'm3', text: 'المساعد Pro', supporting: 'يتطلب الطلب ردًا № 4417', avatar: {icon: 'smart_toy'}, badge: {text: 'بانتظار الرد', tone: 'warning'}, date: at(0, 9, 5)},
  {id: 'm4', text: 'عمر سعيد', supporting: 'التقرير السنوي', avatar: {text: 'ع س'}, count: 1, date: at(1, 18, 40)},
  {id: 'o2', text: 'ريم سالم', supporting: 'نُقل الاجتماع إلى الخميس', avatar: {text: 'ر س'}, date: at(8, 9, 30)}];
customElements.whenDefined('sf-list').then(() => {
  document.getElementById('empty-list').items = [];
  document.getElementById('many-list').items = MANY;
});
