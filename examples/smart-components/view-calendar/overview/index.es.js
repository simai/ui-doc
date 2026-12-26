// El host de pedidos responde a sf-view como un servidor: query.change con la ventana del diseño, record.set al mover y record.open al abrir. En producción, raise() envía las mismas solicitudes y devuelve la respuesta con la misma estructura.
const pause = (ms = 150) => new Promise((done) => setTimeout(done, ms));
const isoDay = (at) => `${at.getFullYear()}-${String(at.getMonth() + 1).padStart(2, '0')}-${String(at.getDate()).padStart(2, '0')}`;
const STATUS = [
  {value: 'new', label: 'Nuevo', status: 'info'},
  {value: 'wait', label: 'Pendiente de pago', status: 'warning'},
  {value: 'paid', label: 'Pagado', status: 'success'},
  {value: 'sent', label: 'Enviado', scheme: 'primary'},
];
const CLIENTS = ['S. L. Margarita', 'Sídorov, autónomo', 'S. A. Vector', 'S. L. «Norte»', 'Kuznetsova, autónoma', 'S. L. «Granito»'];
const COLUMNS = [
  {key: 'title', label: 'Pedido', role: 'title', sortable: true},
  {key: 'status', label: 'Estado', property_type: 'choice', options: STATUS},
  {key: 'client', label: 'Cliente', sortable: true},
  {key: 'amount', label: 'Importe', property_type: 'money', currency: 'RUB', sortable: true},
  {key: 'due', label: 'Entrega', property_type: 'date', sortable: true},
];
const LAYOUT = 'calendar';
// La respuesta configura la fecha de entrega, el color del estado, el cliente bajo el título y tres pedidos por día.
const OPTIONS = {date_field: 'due', color_field: 'status', event_fields: ['client', 'amount'], per_day: 3,
  modes: ['month', 'week', 'list'], undated: 'none'};
// La ventana solicita las fechas visibles con range: [from, to). Se devuelven los registros de ese intervalo.
const answer = (found, window) => {
  if (window.undated) return {records: [], total: 0};
  const [from, to] = window.range ?? ['0000-00-00', '9999-99-99'];
  const records = found.filter((one) => one.due >= from && one.due < to);
  return {records, total: records.length};
};
// Mover un pedido cambia su fecha. La aplicación solo entrega en días laborables: rechaza el domingo y devuelve el pedido a su fecha anterior.
const move = ({record_id: id, value}) => {
  const order = ORDERS.find((one) => one.id === String(id));
  const log = document.querySelector('[data-view-log]');
  const day = String(value).slice(0, 10);
  if (new Date(`${day}T12:00:00`).getDay() === 0) {
    log.textContent = `${order.title}: no entregamos los domingos`;
    return {answer: 'refused', reason: 'sunday', message: 'Los domingos no hay entregas'};
  }
  order.due = day;
  order.revision = String(Number(order.revision) + 1);
  log.textContent = `${order.title}: entrega ${new Date(`${day}T12:00:00`).toLocaleDateString('es-ES')}, la aplicación guardó`;
  return {answer: 'applied', data: {records: [order]}};
};

const firstDay = new Date();
firstDay.setDate(1);
const ORDERS = Array.from({length: 18}, (_, index) => {
  const due = new Date(firstDay);
  due.setDate(1 + ((index * 5) % 27));
  return {
    id: `o${2001 + index}`, revision: '1', title: `Pedido n.º ${2001 + index}`,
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
        log.textContent = `Abrir ${order?.title ?? 'registro'}: la aplicación abre la ficha`;
        return {answer: 'applied'};
      }
      if (intent === 'record.set') return move(payload);
      if (intent !== 'query.change') return {answer: 'unavailable', reason: 'capability-not-provided'};
      const query = payload.query ?? {};
      const search = String(query.search ?? '').trim().toLowerCase();
      const found = ORDERS.filter((order) => !search || `${order.title} ${order.client}`.toLowerCase().includes(search));
      const [order] = query.sort ?? [];
      if (order) found.sort((a, b) => String(a[order.key]).localeCompare(String(b[order.key]), 'es', {numeric: true}) * (order.direction === 'desc' ? -1 : 1));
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
