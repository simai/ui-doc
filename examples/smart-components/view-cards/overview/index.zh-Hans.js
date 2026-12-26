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
const LAYOUT = 'cards';
// 卡片使用最小宽度，标题下分行显示四个字段。每显示六张卡片后可以加载更多。
const OPTIONS = {title_field: 'title', card_fields: ['status', 'client', 'amount', 'due'], size: 's', more: 'button', per_page: 6};
// 根据请求中的页码和应用设定的每页数量返回下一批记录。
const answer = (found, window) => {
  const per = OPTIONS.per_page;
  const start = ((window.page ?? 1) - 1) * per;
  return {records: found.slice(start, start + per), has_next: start + per < found.length};
};
const move = () => ({answer: 'unavailable', reason: 'capability-not-provided'});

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
  SF.language.register('sf-view-cards', 'zh-Hans', {
    'actions-text': '操作',
    'bulk-label': '对选中记录执行操作',
    'card-menu-text': '{title}的操作',
    'card-selected-label': '{title}，已选中',
    'cards-label': '卡片，共 {count} 张',
    'clear-text': '清除选择',
    'cleared-text': '已清除选择',
    'create-text': '创建',
    'deselect-text': '取消选择',
    'more-text': '再显示 {count} 条',
    'more-plain-text': '显示更多',
    'no-cover-text': '暂无图片',
    'open-text': '打开',
    'position-text': '{title}，第 {index} 张，共 {count} 张',
    'reset-text': '重置筛选条件',
    'select-text': '选择{title}',
    'select-short-text': '选择',
    'selected-text': '已选择 {count} 条',
    'selected-one-text': '已选中{title}，共选择 {count} 条',
    'shown-text': '已显示 {shown} 条，共 {total} 条',
    'unselected-one-text': '已取消选择{title}，共选择 {count} 条'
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
        log.textContent = `应用收到打开“${order?.title ?? '记录'}”详情的请求。`;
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
        echo: {filters: {}, search: query.search ?? '', sort: query.sort ?? [], page: query.page ?? 1, per_page: OPTIONS.per_page},
        ...answer(found, query.window ?? {}),
      }};
    },
  };
  view.setHostPort(host);
};

initializeExample();
