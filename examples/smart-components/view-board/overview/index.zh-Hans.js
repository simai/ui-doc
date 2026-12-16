// 模拟订单应用通过宿主端口处理查询、移动和打开记录的请求。实际应用可通过 raise() 将意图发送到服务器，并返回相同格式的响应。
const pause = (ms = 150) => new Promise((done) => setTimeout(done, ms));
const isoDay = (at) => `${at.getFullYear()}-${String(at.getMonth() + 1).padStart(2, '0')}-${String(at.getDate()).padStart(2, '0')}`;
const STATUS = [
  {value: 'new', label: '新订单', status: 'info'},
  {value: 'wait', label: '待付款', status: 'warning'},
  {value: 'paid', label: '已付款', status: 'success'},
  {value: 'sent', label: '已发货', scheme: 'primary'},
];
const CLIENTS = ['春晖商贸', '林记书店', '远航物流', '北辰科技', '陈记花店', '磐石建材'];
const COLUMNS = [
  {key: 'title', label: '订单', role: 'title', sortable: true},
  {key: 'status', label: '状态', property_type: 'choice', options: STATUS},
  {key: 'client', label: '客户', sortable: true},
  {key: 'amount', label: '金额', property_type: 'money', currency: 'RUB', sortable: true},
  {key: 'due', label: '交货日期', property_type: 'date', sortable: true},
];
const LAYOUT = 'board';
// 响应中按订单状态分列。卡片展示两个字段，每列先显示四张，列标题显示订单数和金额合计。
const OPTIONS = {lane_field: 'status', lanes: {order: STATUS.map((lane) => lane.value)}, empty_lanes: 'show',
  card_fields: ['client', 'amount'], totals: ['count', {sum: 'amount'}], per_lane: 4};
// 首次请求返回每列的首批卡片、总数、金额和游标；之后可通过 window.lane 单独加载某一列。
const answer = (found, window) => {
  const per = OPTIONS.per_lane; // 应用设定的每批卡片数
  const lanes = STATUS.filter((lane) => !window.lane || lane.value === window.lane).map((lane) => {
    const all = found.filter((one) => one.status === lane.value);
    const from = window.lane ? Number(window.cursor ?? 0) : 0;
    const sum = all.reduce((total, one) => total + Number(one.amount), 0);
    return {value: lane.value, total: all.length, totals: {amount: {RUB: sum.toFixed(2)}},
      records: all.slice(from, from + per), cursor: from + per < all.length ? String(from + per) : null};
  });
  return {records: [], lanes};
};
// 移动卡片会更改订单状态。未付款的订单无法发货，卡片会回到原位并提示原因。
const move = ({record_id: id, value}) => {
  const order = ORDERS.find((one) => one.id === String(id));
  const log = document.querySelector('[data-view-log]');
  if (value === 'sent' && order.status !== 'paid') {
    log.textContent = `${order.title}尚未付款，无法发货`;
    return {answer: 'refused', reason: 'not-paid', message: '只有已付款的订单才能发货'};
  }
  order.status = value;
  order.revision = String(Number(order.revision) + 1);
  log.textContent = `${order.title}的状态已保存为“${STATUS.find((lane) => lane.value === value).label}”`;
  return {answer: 'applied', data: {records: [order]}};
};

const firstDay = new Date();
firstDay.setDate(1);
const ORDERS = Array.from({length: 18}, (_, index) => {
  const due = new Date(firstDay);
  due.setDate(1 + ((index * 5) % 27));
  return {
    id: `o${2001 + index}`, revision: '1', title: `订单 ${2001 + index}`,
    status: STATUS[(index * 3) % 4].value, client: CLIENTS[index % CLIENTS.length],
    amount: String(9800 + index * 2650), due: isoDay(due), actions: ['view'],
  };
});

const initializeExample = async () => {
  const root = document.querySelector('[data-view-example]');
  if (!root || root.dataset.exampleReady === 'true') return;
  await customElements.whenDefined('sf-view');
  await new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = new URL('../../table/application/assets/view.zh-Hans.js', document.baseURI).href;
    script.onload = resolve;
    script.onerror = reject;
    document.head.append(script);
  });
  SF.language.register('sf-view-board', 'zh-Hans', {
    'actions-text': '操作',
    'add-short-text': '添加',
    'add-text': '在“{lane}”列新建记录',
    'board-label': '看板',
    'bulk-label': '对选中记录执行操作',
    'card-menu-text': '{title}的操作',
    'choose-done-text': '完成',
    'choose-text': '选择',
    'clear-text': '清除选择',
    'collapse-text': '折叠列',
    'collapsed-text': '已折叠“{lane}”列',
    'empty-text': '暂无记录',
    'expand-text': '展开“{lane}”列，共 {count} 条记录',
    'expanded-text': '已展开“{lane}”列',
    'hidden-text': '已隐藏“{lane}”列，可在“视图”中恢复',
    'hide-hint': '可在“视图”中恢复',
    'hide-text': '隐藏列',
    'lane-label': '{lane}，共 {count} 条记录',
    'lane-menu-text': '“{lane}”列',
    'lane-short-text': '列',
    'lanes-label': '看板列',
    'more-text': '再显示 {count} 条',
    'move-selected-text': '移动到…',
    'move-to-text': '移动到',
    'moved-text': '{title}已移到“{lane}”列，位于第 {index} 项，共 {count} 项',
    'new-text': '新建记录',
    'no-move-text': '无权修改',
    'not-moved-text': '未能移动{title}：{reason}',
    'open-text': '打开',
    'placed-text': '{title}：放在列内第 {index} 个位置',
    'refuse-default': '不允许移入此列',
    'refuse-text': '无法移动：{reason}',
    'select-text': '选择{title}',
    'selected-text': '已选择 {count} 条记录',
    'shown-text': '“{lane}”列已恢复显示',
    'sorted-text': '该列已排序，{title}保留在原位',
    'to-end-text': '移至列末尾',
    'to-start-text': '移至列开头',
  });
  root.dataset.exampleReady = 'true';
  const view = root.querySelector('sf-view');
  const log = root.querySelector('[data-view-log]');
  const host = {
    version: '1.15.0',
    capabilities: ['inline-edit', 'row-actions'],
    describe: () => ({fields: [], layouts: [LAYOUT]}),
    async raise(intent, payload) {
      await pause();
      if (intent === 'record.open') {
        const order = ORDERS.find((one) => one.id === String(payload.record_id ?? payload.record_ids?.[0]));
        log.textContent = `由应用打开${order?.title ?? '记录'}的详情`;
        return {answer: 'applied'};
      }
      if (intent === 'record.set') return move(payload);
      if (intent !== 'query.change') return {answer: 'unavailable', reason: 'capability-not-provided'};
      const query = payload.query ?? {};
      const search = String(query.search ?? '').trim().toLowerCase();
      const found = ORDERS.filter((order) => !search || `${order.title} ${order.client}`.toLowerCase().includes(search));
      const [order] = query.sort ?? [];
      if (order) found.sort((a, b) => String(a[order.key]).localeCompare(String(b[order.key]), 'zh-Hans', {numeric: true}) * (order.direction === 'desc' ? -1 : 1));
      return {answer: 'applied', sequence: payload.sequence, data: {
        columns: COLUMNS, total: found.length, view_config: {layouts: {[LAYOUT]: OPTIONS}},
        echo: {filters: {}, search: query.search ?? '', sort: query.sort ?? [], page: query.page ?? 1, per_page: query.per_page ?? 20},
        ...answer(found, query.window ?? {}),
      }};
    },
  };
  view.setHostPort(host);
};

initializeExample();
