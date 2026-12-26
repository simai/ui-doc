// An "application" of orders that answers <sf-view> through its host port the
// way a server does: a query.change with the layout's window, record.set for
// a move, record.open. On a real page raise() sends the same intents to the
// server and returns its answer in the same envelope.
const pause = (ms = 150) => new Promise((done) => setTimeout(done, ms));
const isoDay = (at) => `${at.getFullYear()}-${String(at.getMonth() + 1).padStart(2, '0')}-${String(at.getDate()).padStart(2, '0')}`;
const STATUS = [
  {value: 'new', label: 'New', status: 'info'},
  {value: 'wait', label: 'Awaiting payment', status: 'warning'},
  {value: 'paid', label: 'Paid', status: 'success'},
  {value: 'sent', label: 'Shipped', scheme: 'primary'},
];
const CLIENTS = ['Daisy LLC', 'Sidorov, sole proprietor', 'Vector JSC', 'North LLC', 'Kuznetsova, sole proprietor', 'Granite LLC'];
const COLUMNS = [
  {key: 'title', label: 'Order', role: 'title', sortable: true},
  {key: 'status', label: 'Status', property_type: 'choice', options: STATUS},
  {key: 'client', label: 'Customer', sortable: true},
  {key: 'amount', label: 'Amount', property_type: 'money', currency: 'RUB', sortable: true},
  {key: 'due', label: 'Delivery', property_type: 'date', sortable: true},
];
const LAYOUT = 'calendar';
// The calendar's settings come in the answer: the delivery date, the colour
// of the order's state, the client under the title, three orders a day.
const OPTIONS = {date_field: 'due', color_field: 'status', event_fields: ['client', 'amount'], per_day: 3,
  modes: ['month', 'week', 'list'], undated: 'none'};
// The days on screen: window {range: [from, to)}; the records whose date
// falls in them.
const answer = (found, window) => {
  if (window.undated) return {records: [], total: 0};
  const [from, to] = window.range ?? ['0000-00-00', '9999-99-99'];
  const records = found.filter((one) => one.due >= from && one.due < to);
  return {records, total: records.length};
};
// A move writes the date. The application delivers on working days only:
// a move to a Sunday is refused and the order goes back.
const move = ({record_id: id, value}) => {
  const order = ORDERS.find((one) => one.id === String(id));
  const log = document.querySelector('[data-view-log]');
  const day = String(value).slice(0, 10);
  if (new Date(`${day}T12:00:00`).getDay() === 0) {
    log.textContent = `${order.title}: we do not deliver on Sundays`;
    return {answer: 'refused', reason: 'sunday', message: 'No deliveries on Sundays'};
  }
  order.due = day;
  order.revision = String(Number(order.revision) + 1);
  log.textContent = `${order.title}: delivery ${new Date(`${day}T12:00:00`).toLocaleDateString('en-US')}, saved by the application`;
  return {answer: 'applied', data: {records: [order]}};
};

const firstDay = new Date();
firstDay.setDate(1);
const ORDERS = Array.from({length: 18}, (_, index) => {
  const due = new Date(firstDay);
  due.setDate(1 + ((index * 5) % 27));
  return {
    id: `o${2001 + index}`, revision: '1', title: `Order #${2001 + index}`,
    status: STATUS[(index * 3) % 4].value, client: CLIENTS[index % CLIENTS.length],
    amount: String(9800 + index * 2650), due: isoDay(due), actions: ['view'],
  };
});

const initializeExample = async () => {
  const root = document.querySelector('[data-view-example]');
  if (!root || root.dataset.exampleReady === 'true') return;
  await customElements.whenDefined('sf-view');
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
        log.textContent = `Open ${order?.title ?? 'record'}: the application opens the card`;
        return {answer: 'applied'};
      }
      if (intent === 'record.set') return move(payload);
      if (intent !== 'query.change') return {answer: 'unavailable', reason: 'capability-not-provided'};
      const query = payload.query ?? {};
      const search = String(query.search ?? '').trim().toLowerCase();
      const found = ORDERS.filter((order) => !search || `${order.title} ${order.client}`.toLowerCase().includes(search));
      const [order] = query.sort ?? [];
      if (order) found.sort((a, b) => String(a[order.key]).localeCompare(String(b[order.key]), 'ru', {numeric: true}) * (order.direction === 'desc' ? -1 : 1));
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
