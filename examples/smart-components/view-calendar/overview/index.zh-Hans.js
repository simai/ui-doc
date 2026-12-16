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
const LAYOUT = 'calendar';
// 配送日期决定日程位置，订单状态决定颜色。每天最多显示三个订单。
const OPTIONS = {date_field: 'due', color_field: 'status', event_fields: ['client', 'amount'], per_day: 3,
  modes: ['month', 'week', 'list'], undated: 'none'};
// 返回配送日期在可见范围 [from, to) 内的订单。
const answer = (found, window) => {
  if (window.undated) return {records: [], total: 0};
  const [from, to] = window.range ?? ['0000-00-00', '9999-99-99'];
  const records = found.filter((one) => one.due >= from && one.due < to);
  return {records, total: records.length};
};
// 保存新的配送日期。如果移到星期日，应用会拒绝更改，让订单回到原位。
const move = ({record_id: id, value}) => {
  const order = ORDERS.find((one) => one.id === String(id));
  const log = document.querySelector('[data-view-log]');
  const day = String(value).slice(0, 10);
  if (new Date(`${day}T12:00:00`).getDay() === 0) {
    log.textContent = `${order.title}：星期日不配送`;
    return {answer: 'refused', reason: 'sunday', message: '星期日不配送'};
  }
  order.due = day;
  order.revision = String(Number(order.revision) + 1);
  log.textContent = `${order.title}的配送日期已保存为${new Date(`${day}T12:00:00`).toLocaleDateString('zh-Hans')}`;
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
  SF.language.register('sf-view-calendar', 'zh-Hans', {
    "add-short-text": "添加",
    "add-text": "在{day}新建记录",
    "all-day-text": "全天",
    "bulk-label": "对所选记录执行操作",
    "calendar-label": "日历",
    "clear-date-text": "移除日期",
    "clear-selection-text": "清除选择",
    "close-text": "关闭",
    "dated-text": "{title}的日期已设为{when}",
    "day-empty-text": "暂无记录",
    "day-list-text": "当天的记录",
    "drop-cancelled-text": "已取消移动",
    "earlier-text": "提前一天",
    "empty-text": "此时段没有记录",
    "event-menu-text": "{title}的操作",
    "events-count": {
      "one": "共 {n} 条记录",
      "other": "共 {n} 条记录"
    },
    "events-none": "暂无记录",
    "held-text": "将{title}拖到目标日期",
    "later-text": "推迟一天",
    "mode-changed-text": "当前视图：{mode}",
    "mode-day": "日",
    "mode-list": "列表",
    "mode-month": "月",
    "mode-three": "三天",
    "mode-week": "周",
    "modes-label": "日历视图",
    "more-label": "{day}还有 {count} 条记录",
    "more-text": "+{count}",
    "move-selected-text": "移动到…",
    "moved-text": "{title}已移至{when}",
    "next-text": "下一时段",
    "no-right-text": "无权修改",
    "not-moved-text": "未能移动{title}：{reason}",
    "off-mark": "休息日",
    "open-text": "打开",
    "pick-label": "选择“{title}”的目标日期",
    "pick-text": "移动到…",
    "previous-text": "上一时段",
    "refuse-default": "无法移到此处",
    "refuse-denied": "无权修改此记录",
    "refuse-end-before-start": "结束时间早于开始时间",
    "refuse-locked": "记录已锁定",
    "refuse-past": "该日期已过",
    "refuse-patch-invalid": "日期未获接受",
    "refuse-text": "操作受限：{reason}",
    "refuse-too-long": "日程持续时间过长",
    "refuse-weekday": "不允许在这一天安排日程",
    "resized-text": "{title}的结束时间已调整为{time}",
    "select-text": "选择{title}",
    "selected-text": "已选择 {count} 条",
    "source-time-text": "来源时间：{time}（{zone}）",
    "to-today-text": "移到今天",
    "today-mark": "今天",
    "today-said-text": "今天是{day}",
    "today-text": "今天",
    "truncated-text": "尚有记录未显示，请缩小筛选范围",
    "undated-close-text": "关闭“无日期”栏",
    "undated-closed-text": "“无日期”栏已关闭",
    "undated-empty-text": "没有无日期的记录",
    "undated-head-text": "无日期 · {count}",
    "undated-hint": "拖到某一天即可设置日期",
    "undated-hint-phone": "长按记录或按 Shift+F10，然后选择“移动到…”设置日期",
    "undated-label": "无日期",
    "undated-list-closed-text": "正在显示所选日期的记录",
    "undated-list-opened-text": "正在显示无日期的记录",
    "undated-moved-text": "已移除{title}的日期，记录已移入“无日期”栏",
    "undated-opened-text": "“无日期”栏已展开",
    "undated-text": "无日期 {count}"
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
