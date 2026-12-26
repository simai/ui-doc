// Uma aplicação de pedidos que responde a <sf-view> por sua porta, da
// maneira que um servidor faz: uma query.change com a janela do layout, record.set para
// Em uma página real, raise() envia as mesmas intenções para a
// servidor e retorna sua resposta no mesmo envelope.
const pause = (ms = 150) => new Promise((done) => setTimeout(done, ms));
const isoDay = (at) => `${at.getFullYear()}-${String(at.getMonth() + 1).padStart(2, '0')}-${String(at.getDate()).padStart(2, '0')}`;
const STATUS = [
  {value: 'new', label: 'Novo', status: 'info'},
  {value: 'wait', label: 'Aguardando pagamento', status: 'warning'},
  {value: 'paid', label: 'Pago', status: 'success'},
  {value: 'sent', label: 'Enviado', scheme: 'primary'},
];
const CLIENTS = ['Margarida Ltda.', 'Silva Comércio', 'Vetor S.A.', 'Norte Ltda.', 'Costa Serviços', 'Granito Ltda.'];
const COLUMNS = [
  {key: 'title', label: 'Pedido', role: 'title', sortable: true},
  {key: 'status', label: 'Estado', property_type: 'choice', options: STATUS},
  {key: 'client', label: 'Cliente', sortable: true},
  {key: 'amount', label: 'Valor', property_type: 'money', currency: 'BRL', sortable: true},
  {key: 'due', label: 'Entrega', property_type: 'date', sortable: true},
];
const LAYOUT = 'calendar';
// As configurações do calendário vêm na resposta: a data de entrega, a cor
// do estado da ordem, o cliente sob o título, três ordens por dia.
const OPTIONS = {date_field: 'due', color_field: 'status', event_fields: ['client', 'amount'], per_day: 3,
  modes: ['month', 'week', 'list'], undated: 'none'};
// Dias visíveis: janela {range: [from, to)}. Os registros cuja data
// falls in them.
const answer = (found, window) => {
  if (window.undated) return {records: [], total: 0};
  const [from, to] = window.range ?? ['0000-00-00', '9999-99-99'];
  const records = found.filter((one) => one.due >= from && one.due < to);
  return {records, total: records.length};
};
// Um movimento escreve a data. O aplicativo entrega apenas em dias úteis:
// A mudança para um domingo é recusada e a ordem volta.
const move = ({record_id: id, value}) => {
  const order = ORDERS.find((one) => one.id === String(id));
  const log = document.querySelector('[data-view-log]');
  const day = String(value).slice(0, 10);
  if (new Date(`${day}T12:00:00`).getDay() === 0) {
    log.textContent = `${order.title}: não fazemos entregas aos domingos`;
    return {answer: 'refused', reason: 'sunday', message: 'Não há entregas aos domingos'};
  }
  order.due = day;
  order.revision = String(Number(order.revision) + 1);
  log.textContent = `${order.title}: entrega ${new Date(`${day}T12:00:00`).toLocaleDateString('pt-BR')}, a aplicação salvou`;
  return {answer: 'applied', data: {records: [order]}};
};

const firstDay = new Date();
firstDay.setDate(1);
const ORDERS = Array.from({length: 18}, (_, index) => {
  const due = new Date(firstDay);
  due.setDate(1 + ((index * 5) % 27));
  return {
    id: `o${2001 + index}`, revision: '1', title: `Pedido № ${2001 + index}`,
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
        log.textContent = `Abrir ${order?.title ?? 'registro'}: a aplicação abre a ficha`;
        return {answer: 'applied'};
      }
      if (intent === 'record.set') return move(payload);
      if (intent !== 'query.change') return {answer: 'unavailable', reason: 'capability-not-provided'};
      const query = payload.query ?? {};
      const search = String(query.search ?? '').trim().toLowerCase();
      const found = ORDERS.filter((order) => !search || `${order.title} ${order.client}`.toLowerCase().includes(search));
      const [order] = query.sort ?? [];
      if (order) found.sort((a, b) => String(a[order.key]).localeCompare(String(b[order.key]), 'pt-BR', {numeric: true}) * (order.direction === 'desc' ? -1 : 1));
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
