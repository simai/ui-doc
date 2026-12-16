// احذف المرشّح الشخصي فورًا لإمكانية استعادته ولأن حذفه لا يؤثر في الآخرين. سمِّ العنصر المحذوف في الرسالة وأتح التراجع طوال ظهورها.
const views = [
  {id: 'v1', text: 'طلباتي خلال الأسبوع', supporting: 'الحالة: جديد، مدفوع', icon: 'filter_alt'},
  {id: 'v2', text: 'بانتظار رد منذ أكثر من يوم', supporting: 'بلا رد، مضى على الإنشاء أكثر من يوم', icon: 'filter_alt'},
  {id: 'v3', text: 'الطلبات الكبيرة', supporting: 'المبلغ: من 50٬000 ر.س.', icon: 'filter_alt'},
];

const initialize = async () => {
  await Promise.all(['sf-list'].map((tag) => customElements.whenDefined(tag)));
  const list = document.querySelector('#own-views');
  const toasts = document.querySelector('#own-toasts');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  const render = () => list.setItems({items: views, options: {hasMore: false}});
  list.actions = [{id: 'delete', text: 'حذف', icon: 'delete', destructive: true}];

  list.addEventListener('sf-list-apply', (event) => {
    if (event.detail.action !== 'delete') return;
    const at = views.findIndex((view) => view.id === event.detail.ids[0]);
    if (at < 0) return;
    const [removed] = views.splice(at, 1);
    render();
    const toast = document.createElement('sf-toast');
    toast.setAttribute('icon', 'delete');
    toast.setAttribute('title', `التصفية «${removed.text}» حُذف`);
    toast.setAttribute('action-text', 'تراجع');
    toast.setAttribute('action', 'undo');
    toast.setAttribute('duration', '8000');
    toast.addEventListener('sf-toast-action', () => {
      views.splice(Math.min(at, views.length), 0, removed);
      render();
      toast.remove();
    });
    toasts.append(toast);
  });

  render();
};

initialize();
