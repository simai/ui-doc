// يمرّر المضيف بيانات المحادثات ويستجيب لاختيارها أو أرشفتها.
const day = 24 * 60 * 60 * 1000;
const now = Date.now();
const threads = [
  {id: 't1', title: 'خطة إطلاق الكتالوج', updated_at: new Date(now - 20 * 60 * 1000).toISOString(), caption: 'ليلى: وافقت على التصميم', unread: 2},
  {id: 't2', title: 'أسئلة حول الدفع', updated_at: new Date(now - 3 * 60 * 60 * 1000).toISOString(), caption: 'المساعد: أُرسلت الفاتورة'},
  {id: 't3', title: 'تقرير سبتمبر', updated_at: new Date(now - day - 60 * 60 * 1000).toISOString()},
  {id: 't4', title: 'نقل الموقع', updated_at: new Date(now - 5 * day).toISOString(), caption: 'عمر: تم تحديث سجلات DNS'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-chat-threads');
  const list = document.querySelector('#thread-list-overview');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setThreads(threads, {hasMore: false});
  list.addEventListener('sf-chat-threads-open', (event) => { list.selected = event.detail.id; });
  list.addEventListener('sf-chat-threads-archive', (event) => { list.removeThread(event.detail.id); });
};

initialize();
