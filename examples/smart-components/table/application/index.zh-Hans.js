// 此示例用本地记录模拟应用。实际应用可通过同一接口向服务器发送请求并返回响应。
const PROJECTS = [
  {id: 1, name: '客户门户', owner: '安娜·别洛娃', status: 'active', updated_at: '2026-10-01T09:00:00Z'},
  {id: 2, name: '产品目录', owner: '伊利亚·奥尔洛夫', status: 'paused', updated_at: '2026-09-21T14:30:00Z'},
  {id: 3, name: '移动应用', owner: '玛丽娅·科托娃', status: 'active', updated_at: '2026-10-12T11:15:00Z'},
  {id: 4, name: '内部门户', owner: '安娜·别洛娃', status: 'done', updated_at: '2026-08-30T08:45:00Z'},
  {id: 5, name: '帮助中心', owner: '奥列格·斯米尔诺夫', status: 'active', updated_at: '2026-10-14T16:20:00Z'},
  {id: 6, name: '支付网关', owner: '伊利亚·奥尔洛夫', status: 'paused', updated_at: '2026-09-02T10:05:00Z'},
  {id: 7, name: '客户账户', owner: '玛丽娅·科托娃', status: 'done', updated_at: '2026-07-18T13:00:00Z'},
];

const COLUMNS = [
  {key: 'name', label: '项目', role: 'title', sortable: true},
  {key: 'owner', label: '负责人', sortable: true},
  {key: 'status', label: '状态', property_type: 'choice', options: [
    {value: 'active', label: '进行中', color: 'primary'},
    {value: 'paused', label: '已暂停', color: 'warning'},
    {value: 'done', label: '已完成', color: 'success'},
  ]},
  {key: 'updated_at', label: '更新时间', property_type: 'datetime', sortable: true},
];

// 应用提供操作标签；每条记录的 actions 决定可执行的操作。
const ROW_ACTIONS = [{id: 'archive', label: '归档', icon: 'archive'}];

const dateFormat = new Intl.DateTimeFormat('zh-Hans', {dateStyle: 'medium', timeStyle: 'short'});

const initializeApplicationView = async () => {
  const template = document.querySelector('#projects-application-template');
  if (!template) return;
  if (!window.SF?.language) {
    await new Promise(resolve => window.addEventListener('sf-loader-init', resolve, {once: true}));
  }
  await Promise.all(['view', 'table'].map(name => new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = new URL(`../application/assets/${name}.zh-Hans.js`, document.baseURI).href;
    script.onload = resolve;
    script.onerror = () => reject(new Error('无法加载数据视图的简体中文词条'));
    document.head.append(script);
  })));
  template.replaceWith(template.content.cloneNode(true));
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
      rows = [...rows].sort((a, b) => String(a[order.key]).localeCompare(String(b[order.key]), 'zh-Hans')
        * (order.direction === 'desc' ? -1 : 1));
    }
    const start = (query.page - 1) * query.per_page;
    return {
      columns: COLUMNS,
      // 记录值的键与列的键对应。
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
      // 返回个人设置及其版本，以便保存列设置时检查版本。
      column_settings: {target: {kind: 'personal', revision: personal.revision}, layers: {personal}},
    };
  };

  const host = {
    version: '1.12.0',
    capabilities: ['row-actions', 'personal-column-settings'],
    async raise(intent, payload) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      if (intent === 'query.change') {
        if (scenario === 'refused') return {answer: 'refused', reason: 'forbidden', message: '你没有查看这些项目的权限。', sequence: payload.sequence};
        if (scenario === 'unavailable') return {answer: 'unavailable', reason: 'server-error', sequence: payload.sequence};
        return {answer: 'applied', sequence: payload.sequence, data: answerQuery(payload)};
      }
      if (intent === 'record.open') {
        log.textContent = `打开记录 ${payload.record_ids.join('、')}，由应用负责跳转。`;
        return {answer: 'applied'};
      }
      if (intent === 'record.mutate' && payload.action_id === 'archive') {
        const changed = records.filter((record) => payload.record_ids.map(String).includes(String(record.id)));
        changed.forEach((record) => {
          record.status = 'done';
          record.revision = String(Number(record.revision) + 1);
          record.updated_at = new Date().toISOString();
        });
        log.textContent = `已归档：${changed.map((record) => record.name).join('、')}`;
        // 只返回发生变化的记录，视图将更新相应的行。
        return {answer: 'applied', data: {records: changed.map((record) => ({...record, actions: ['view']}))}};
      }
      if (intent === 'settings.save_personal') {
        if (String(payload.base_revision) !== personal.revision) return {answer: 'conflict', reason: 'stale-revision'};
        personal = {revision: String(Number(personal.revision) + 1), columns: payload.columnSettings ?? {}};
        return {answer: 'applied', data: {column_settings: {target: {kind: 'personal', revision: personal.revision}, layers: {personal}}}};
      }
      // 此应用不支持该操作。
      return {answer: 'unavailable', reason: 'capability-not-provided'};
    },
    // 日期由应用按当前语言格式化。
    formatFieldValue(field, value) {
      if (field?.property_type !== 'datetime' && field?.type !== 'datetime') return undefined;
      return value ? dateFormat.format(new Date(value)) : '';
    },
  };

  view.setHostPort(host);
  // active 表示选中状态，aria-pressed 将其传达给辅助技术。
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
