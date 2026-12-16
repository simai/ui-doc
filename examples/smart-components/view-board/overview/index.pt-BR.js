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
const LAYOUT = 'board';
// As configurações do conselho vêm na resposta: pistas pelo estado da ordem, dois
// campos em um cartão, a contagem e a soma em uma cabeça de pista, quatro cartas por pista.
const OPTIONS = {lane_field: 'status', lanes: {order: STATUS.map((lane) => lane.value)}, empty_lanes: 'show',
  card_fields: ['client', 'amount'], totals: ['count', {sum: 'amount'}], per_lane: 4};
// A janela da pista: as primeiras cartas de cada pista, seu total e sua soma, uma
// cursor para Mostrar mais (uma consulta com window.lane pergunta uma faixa).
const answer = (found, window) => {
  const per = OPTIONS.per_lane; // the application's own lane size
  const lanes = STATUS.filter((lane) => !window.lane || lane.value === window.lane).map((lane) => {
    const all = found.filter((one) => one.status === lane.value);
    const from = window.lane ? Number(window.cursor ?? 0) : 0;
    const sum = all.reduce((total, one) => total + Number(one.amount), 0);
    return {value: lane.value, total: all.length, totals: {amount: {BRL: sum.toFixed(2)}},
      records: all.slice(from, from + per), cursor: from + per < all.length ? String(from + per) : null};
  });
  return {records: [], lanes};
};
// Um movimento é uma mudança no campo da pista. O aplicativo se recusa a enviar um
// ordem que não é paga: o cartão volta e o motivo é dito.
const move = ({record_id: id, value}) => {
  const order = ORDERS.find((one) => one.id === String(id));
  const log = document.querySelector('[data-view-log]');
  if (value === 'sent' && order.status !== 'paid') {
    log.textContent = `${order.title} não foi enviado: o pagamento precisa ser confirmado`;
    return {answer: 'refused', reason: 'not-paid', message: 'Somente pedidos pagos podem ser enviados'};
  }
  order.status = value;
  order.revision = String(Number(order.revision) + 1);
  log.textContent = `${order.title}: ${STATUS.find((lane) => lane.value === value).label}, a aplicação salvou`;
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
