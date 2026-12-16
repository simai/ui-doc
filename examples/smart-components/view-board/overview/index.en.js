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
const LAYOUT = 'board';
// The board's settings come in the answer: lanes by the order's state, two
// fields on a card, the count and the sum in a lane head, four cards a lane.
const OPTIONS = {lane_field: 'status', lanes: {order: STATUS.map((lane) => lane.value)}, empty_lanes: 'show',
  card_fields: ['client', 'amount'], totals: ['count', {sum: 'amount'}], per_lane: 4};
// The lane window: the first cards of every lane, its total and its sum, a
// cursor for “Show more” (a query with window.lane asks one lane on).
const answer = (found, window) => {
  const per = OPTIONS.per_lane; // the application's own lane size
  const lanes = STATUS.filter((lane) => !window.lane || lane.value === window.lane).map((lane) => {
    const all = found.filter((one) => one.status === lane.value);
    const from = window.lane ? Number(window.cursor ?? 0) : 0;
    const sum = all.reduce((total, one) => total + Number(one.amount), 0);
    return {value: lane.value, total: all.length, totals: {amount: {RUB: sum.toFixed(2)}},
      records: all.slice(from, from + per), cursor: from + per < all.length ? String(from + per) : null};
  });
  return {records: [], lanes};
};
// A move is a change of the lane field. The application refuses to send an
// order that is not paid: the card goes back and the reason is said.
const move = ({record_id: id, value}) => {
  const order = ORDERS.find((one) => one.id === String(id));
  const log = document.querySelector('[data-view-log]');
  if (value === 'sent' && order.status !== 'paid') {
    log.textContent = `${order.title} could not ship: payment is required first`;
    return {answer: 'refused', reason: 'not-paid', message: 'Only paid orders can ship'};
  }
  order.status = value;
  order.revision = String(Number(order.revision) + 1);
  log.textContent = `${order.title}: “${STATUS.find((lane) => lane.value === value).label}”, saved by the application`;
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
