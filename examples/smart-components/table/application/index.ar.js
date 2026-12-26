// يستخدم التطبيق منفذ المضيف لعرض سجلات محلية. في المشروع الفعلي تُرسَل الطلبات نفسها إلى الخادم.
const PROJECTS = [
  {id: 1, name: 'بوابة العملاء', owner: 'مريم علي', status: 'active', updated_at: '2026-10-01T09:00:00Z'},
  {id: 2, name: 'كتالوج المنتجات', owner: 'عمر حسن', status: 'paused', updated_at: '2026-09-21T14:30:00Z'},
  {id: 3, name: 'تطبيق الهاتف', owner: 'ليلى منصور', status: 'active', updated_at: '2026-10-12T11:15:00Z'},
  {id: 4, name: 'البوابة الداخلية', owner: 'مريم علي', status: 'done', updated_at: '2026-08-30T08:45:00Z'},
  {id: 5, name: 'مركز المساعدة', owner: 'كريم سالم', status: 'active', updated_at: '2026-10-14T16:20:00Z'},
  {id: 6, name: 'بوابة الدفع', owner: 'عمر حسن', status: 'paused', updated_at: '2026-09-02T10:05:00Z'},
  {id: 7, name: 'الحساب الشخصي', owner: 'ليلى منصور', status: 'done', updated_at: '2026-07-18T13:00:00Z'},
];

const COLUMNS = [
  {key: 'name', label: 'المشروع', role: 'title', sortable: true},
  {key: 'owner', label: 'المسؤول', sortable: true},
  {key: 'status', label: 'الحالة', property_type: 'choice', options: [
    {value: 'active', label: 'قيد التنفيذ', color: 'primary'},
    {value: 'paused', label: 'متوقّف مؤقتًا', color: 'warning'},
    {value: 'done', label: 'مكتمل', color: 'success'},
  ]},
  {key: 'updated_at', label: 'آخر تعديل', property_type: 'datetime', sortable: true},
];

// تحدّد actions الإجراءات المتاحة لكل سجلّ، وتُعرَّف تسمياتها هنا.
const ROW_ACTIONS = [{id: 'archive', label: 'أرشفة', icon: 'archive'}];

const dateFormat = new Intl.DateTimeFormat('ar', {dateStyle: 'medium', timeStyle: 'short'});

const initializeApplicationView = async () => {
  const root = document.querySelector('[data-application-demo]');
  if (!root || root.dataset.exampleReady === 'true') return;
  await customElements.whenDefined('sf-view');
  root.dataset.exampleReady = 'true';

  const view = root.querySelector('sf-view');
  const log = root.querySelector('[data-application-log]');
  let scenario = 'normal';
  const records = PROJECTS.map((project) => ({...project, revision: '1'}));
  let personal = {revision: '1', columns: {}};

  const answerQuery = ({query}) => {
    const search = query.search.trim().toLowerCase();
    let rows = records.filter((record) => !search || record.name.toLowerCase().includes(search));
    const [order] = query.sort;
    if (order) {
      rows = [...rows].sort((a, b) => String(a[order.key]).localeCompare(String(b[order.key]), 'ar')
        * (order.direction === 'desc' ? -1 : 1));
    }
    const start = (query.page - 1) * query.per_page;
    return {
      columns: COLUMNS,
      // تتطابق مفاتيح قيم السجلّ مع مفاتيح الأعمدة.
      records: rows.slice(start, start + query.per_page).map((record) => ({
        ...record,
        actions: record.status === 'done' ? ['view'] : ['view', 'archive'],
      })),
      total: rows.length,
      row_actions: ROW_ACTIONS,
      echo: {
        filters_chosen: query.filters, filters: query.filters, filters_rejected: [],
        search: query.search, sort: query.sort, page: query.page, per_page: query.per_page,
      },
      // تُرسل التفضيلات الشخصية مع رقم المراجعة المستخدم عند حفظ إعدادات الأعمدة.
      column_settings: {target: {kind: 'personal', revision: personal.revision}, layers: {personal}},
    };
  };

  const host = {
    version: '1.12.0',
    capabilities: ['row-actions', 'personal-column-settings'],
    async raise(intent, payload) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      if (intent === 'query.change') {
        if (scenario === 'refused') return {answer: 'refused', reason: 'forbidden', message: 'لا تملك صلاحية الوصول إلى المشاريع', sequence: payload.sequence};
        if (scenario === 'unavailable') return {answer: 'unavailable', reason: 'server-error', sequence: payload.sequence};
        return {answer: 'applied', sequence: payload.sequence, data: answerQuery(payload)};
      }
      if (intent === 'record.open') {
        log.textContent = `فتح السجلّ ${payload.record_ids.join('، ')}: يتولّى التطبيق الانتقال`;
        return {answer: 'applied'};
      }
      if (intent === 'record.mutate' && payload.action_id === 'archive') {
        const changed = records.filter((record) => payload.record_ids.map(String).includes(String(record.id)));
        changed.forEach((record) => {
          record.status = 'done';
          record.revision = String(Number(record.revision) + 1);
          record.updated_at = new Date().toISOString();
        });
        log.textContent = `تمت الأرشفة: ${changed.map((record) => record.name).join('، ')}`;
        // يُعيد التطبيق السجلات المعدّلة فقط كي يُحدَّث ما تغيّر من الصفوف.
        return {answer: 'applied', data: {records: changed.map((record) => ({...record, actions: ['view']}))}};
      }
      if (intent === 'settings.save_personal') {
        if (String(payload.base_revision) !== personal.revision) return {answer: 'conflict', reason: 'stale-revision'};
        personal = {revision: String(Number(personal.revision) + 1), columns: payload.columnSettings ?? {}};
        return {answer: 'applied', data: {column_settings: {target: {kind: 'personal', revision: personal.revision}, layers: {personal}}}};
      }
      // هذا الطلب غير مدعوم في التطبيق.
      return {answer: 'unavailable', reason: 'capability-not-provided'};
    },
    // يتولّى التطبيق تنسيق التواريخ في الخلايا.
    formatFieldValue(field, value) {
      if (field?.property_type !== 'datetime' && field?.type !== 'datetime') return undefined;
      return value ? dateFormat.format(new Date(value)) : '';
    },
  };

  view.setHostPort(host);
  // تحدّد active الزرّ المحدّد بصريًا وتعلن aria-pressed عن حالته.
  root.querySelector('[data-scenarios]').addEventListener('click', (event) => {
    const button = event.target.closest('[data-scenario]');
    if (!button) return;
    scenario = button.dataset.scenario;
    root.querySelectorAll('[data-scenario]').forEach((item) => {
      const pressed = item === button;
      item.classList.toggle('active', pressed);
      item.setAttribute('aria-pressed', String(pressed));
    });
    view.refresh();
  });
};

initializeApplicationView();
