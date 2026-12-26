const at = (daysAgo, h, m) => { const d = new Date(); d.setDate(d.getDate() - daysAgo); d.setHours(h, m, 0, 0); return d.toISOString(); };
const MAIL = [
  {id: 'm1', text: 'الأخبار SIMAI', supporting: 'صدر إصدار جديد SIMAI Framework', avatar: {icon: 'campaign', shape: 'square'}, pinned: true, date: at(0, 8, 0)},
  {id: 'm2', text: 'ليلى بلال', supporting: 'عقد التوريد لشهر ديسمبر — سأرسله بعد الظهر', avatar: {text: 'ل ب'}, count: 3, date: at(0, 11, 20)},
  {id: 'm3', text: 'المساعد Pro', supporting: 'يتطلب الطلب ردًا № 4417', avatar: {icon: 'smart_toy'}, badge: {text: 'بانتظار الرد', tone: 'warning'}, date: at(0, 9, 5)},
  {id: 'm4', text: 'عمر سعيد', supporting: 'التقرير السنوي: أحدث نسخة من الجدول', avatar: {text: 'ع س'}, count: 1, date: at(1, 18, 40)},
  {id: 'm5', text: 'شركة «أكوابور»', supporting: 'فاتورة № 1182 لشهر نوفمبر', avatar: {text: 'ل ب', shape: 'square'}, date: at(1, 10, 15)},
  {id: 'm6', text: 'سارة منصور', supporting: 'صور من الموقع, 12 ملفات', avatar: {text: 'س م'}, date: at(3, 16, 2)}];
const OLDER = [
  {id: 'o1', text: 'شركة الشحن', supporting: 'الطلب № 10231 وُصّل', avatar: {icon: 'local_shipping', shape: 'square'}, date: at(7, 12, 0)},
  {id: 'o2', text: 'ريم سالم', supporting: 'نُقل الاجتماع إلى الخميس', avatar: {text: 'ر س'}, date: at(8, 9, 30)},
  {id: 'o3', text: 'Larena', supporting: 'النسخة الاحتياطية جاهزة', avatar: {icon: 'backup', shape: 'square'}, date: at(8, 3, 0)},
  {id: 'o4', text: 'عادل موسى', supporting: 'تقدير تكاليف التركيب', avatar: {text: 'ع م'}, date: at(9, 14, 45)}];
const ACTIONS = [{id: 'read', text: 'مقروء', icon: 'drafts'}, {id: 'archive', text: 'أرشفة', icon: 'archive'}, {id: 'delete', text: 'حذف', icon: 'delete', destructive: true}];
const THREAD = [
  {id: 'f1', author: 'anna', 'author-name': 'ليلى بلال', text: 'مرحبًا! أوشكنا على الانتهاء من عقد التوريد لشهر ديسمبر.'},
  {id: 'f2', author: 'me', own: true, text: 'شكرًا. هل الكمية نفسها؟ — 40 مضخات?'},
  {id: 'f3', author: 'anna', 'author-name': 'ليلى بلال', text: 'نعم، بالإضافة إلى 12 فلاتر. سأرسله بعد الظهر.'}];
Promise.all(['sf-list', 'sf-list-feed'].map((t) => customElements.whenDefined(t))).then(() => {
  const inbox = document.getElementById('inbox');
  let rows = MAIL.slice(), more = true;
  const draw = () => { inbox.items = rows; inbox.actions = ACTIONS; inbox.toggleAttribute('has-more', more); };
  draw();
  document.getElementById('mail-thread').items = THREAD;
  inbox.addEventListener('sf-list-open', (event) => {
    const id = event.detail.id;
    inbox.setAttribute('selected', id);
    rows = rows.map((row) => { if (row.id !== id) return row; const {count, ...rest} = row; return rest; });
    draw();
    document.getElementById('mail-subject').textContent = rows.find((row) => row.id === id)?.supporting ?? '';
  });
  inbox.addEventListener('sf-list-load-more', () => {
    if (!more) return;
    more = false;
    setTimeout(() => { rows = rows.concat(OLDER); draw(); }, 600);
  });
});
