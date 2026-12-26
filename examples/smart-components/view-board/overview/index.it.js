// Questa applicazione per gli ordini risponde alla porta di <sf-view> come un server: query.change per la finestra della vista, record.set per uno spostamento e record.open per l’apertura. In produzione raise() trasmette le stesse richieste al server e restituisce la risposta nello stesso formato.
const pause = (ms = 150) => new Promise((done) => setTimeout(done, ms));
const isoDay = (at) => `${at.getFullYear()}-${String(at.getMonth() + 1).padStart(2, '0')}-${String(at.getDate()).padStart(2, '0')}`;
const STATUS = [
  {value: 'new', label: 'Nuovo', status: 'info'},
  {value: 'wait', label: 'In attesa di pagamento', status: 'warning'},
  {value: 'paid', label: 'Pagato', status: 'success'},
  {value: 'sent', label: 'Spedito', scheme: 'primary'},
];
const CLIENTS = ['Società «Margherita»', 'Laboratorio Boschi', 'Società «Vettore»', 'Società «Nord»', 'Laboratorio Martini', 'Società «Granito»'];
const COLUMNS = [
  {key: 'title', label: 'Ordine', role: 'title', sortable: true},
  {key: 'status', label: 'Stato', property_type: 'choice', options: STATUS},
  {key: 'client', label: 'Cliente', sortable: true},
  {key: 'amount', label: 'Importo', property_type: 'money', currency: 'EUR', sortable: true},
  {key: 'due', label: 'Consegna', property_type: 'date', sortable: true},
];
const LAYOUT = 'board';
// La risposta configura la bacheca: colonne per stato, due campi per scheda, conteggio e importo totale in ogni intestazione, quattro schede per colonna.
const OPTIONS = {lane_field: 'status', lanes: {order: STATUS.map((lane) => lane.value)}, empty_lanes: 'show',
  card_fields: ['client', 'amount'], totals: ['count', {sum: 'amount'}], per_lane: 4};
// La finestra include le prime schede, il numero totale, la somma e il cursore di ogni colonna. «Mostra altri» richiede le schede successive di una colonna tramite window.lane.
const answer = (found, window) => {
  const per = OPTIONS.per_lane; // the application's own lane size
  const lanes = STATUS.filter((lane) => !window.lane || lane.value === window.lane).map((lane) => {
    const all = found.filter((one) => one.status === lane.value);
    const from = window.lane ? Number(window.cursor ?? 0) : 0;
    const sum = all.reduce((total, one) => total + Number(one.amount), 0);
    return {value: lane.value, total: all.length, totals: {amount: {EUR: sum.toFixed(2)}},
      records: all.slice(from, from + per), cursor: from + per < all.length ? String(from + per) : null};
  });
  return {records: [], lanes};
};
// Spostare una scheda cambia il valore del campo della colonna. L’applicazione rifiuta la spedizione di un ordine non pagato. La scheda torna nella posizione iniziale e viene annunciato il motivo.
const move = ({record_id: id, value}) => {
  const order = ORDERS.find((one) => one.id === String(id));
  const log = document.querySelector('[data-view-log]');
  if (value === 'sent' && order.status !== 'paid') {
    log.textContent = `${order.title} non spedito: occorre prima effettuare il pagamento`;
    return {answer: 'refused', reason: 'not-paid', message: 'È possibile spedire soltanto un ordine pagato'};
  }
  order.status = value;
  order.revision = String(Number(order.revision) + 1);
  log.textContent = `${order.title}: «${STATUS.find((lane) => lane.value === value).label}», l’applicazione ha registrato`;
  return {answer: 'applied', data: {records: [order]}};
};

const firstDay = new Date();
firstDay.setDate(1);
const ORDERS = Array.from({length: 18}, (_, index) => {
  const due = new Date(firstDay);
  due.setDate(1 + ((index * 5) % 27));
  return {
    id: `o${2001 + index}`, revision: '1', title: `Ordine № ${2001 + index}`,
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
        log.textContent = `Apri ${order?.title ?? 'record'}: l’applicazione apre la scheda`;
        return {answer: 'applied'};
      }
      if (intent === 'record.set') return move(payload);
      if (intent !== 'query.change') return {answer: 'unavailable', reason: 'capability-not-provided'};
      const query = payload.query ?? {};
      const search = String(query.search ?? '').trim().toLowerCase();
      const found = ORDERS.filter((order) => !search || `${order.title} ${order.client}`.toLowerCase().includes(search));
      const [order] = query.sort ?? [];
      if (order) found.sort((a, b) => String(a[order.key]).localeCompare(String(b[order.key]), 'it', {numeric: true}) * (order.direction === 'desc' ? -1 : 1));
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
