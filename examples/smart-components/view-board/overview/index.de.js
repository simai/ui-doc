// Die Beispielanwendung beantwortet query.change, record.set und record.open
// über die Host-Schnittstelle. Im Produktivbetrieb leitet raise() die
// Anfragen an den Server weiter.
const pause = (ms = 150) => new Promise((done) => setTimeout(done, ms));
const isoDay = (at) => `${at.getFullYear()}-${String(at.getMonth() + 1).padStart(2, '0')}-${String(at.getDate()).padStart(2, '0')}`;
const STATUS = [
  {value: 'new', label: 'Neu', status: 'info'},
  {value: 'wait', label: 'Wartet auf Zahlung', status: 'warning'},
  {value: 'paid', label: 'Bezahlt', status: 'success'},
  {value: 'sent', label: 'Versendet', scheme: 'primary'},
];
const CLIENTS = ['Kamille GmbH', 'Sander e. K.', 'Vektor AG', 'Nord GmbH', 'Kaiser e. K.', 'Granit GmbH'];
const COLUMNS = [
  {key: 'title', label: 'Bestellung', role: 'title', sortable: true},
  {key: 'status', label: 'Status', property_type: 'choice', options: STATUS},
  {key: 'client', label: 'Kunde', sortable: true},
  {key: 'amount', label: 'Betrag', property_type: 'money', currency: 'EUR', sortable: true},
  {key: 'due', label: 'Lieferung', property_type: 'date', sortable: true},
];
const LAYOUT = 'board';
// Die Antwort bestimmt Spalten nach Status, zwei Felder je Karte,
// Anzahl und Summe im Spaltenkopf und vier Karten pro Spalte.
const OPTIONS = {lane_field: 'status', lanes: {order: STATUS.map((lane) => lane.value)}, empty_lanes: 'show',
  card_fields: ['client', 'amount'], totals: ['count', {sum: 'amount'}], per_lane: 4};
// Der Ausschnitt liefert erste Karten, Anzahl, Summe und Cursor je Spalte.
// Eine Anfrage mit window.lane lädt weitere Karten für genau eine Spalte.
const answer = (found, window) => {
  const per = OPTIONS.per_lane; // Von der Anwendung festgelegte Kartenzahl je Spalte
  const lanes = STATUS.filter((lane) => !window.lane || lane.value === window.lane).map((lane) => {
    const all = found.filter((one) => one.status === lane.value);
    const from = window.lane ? Number(window.cursor ?? 0) : 0;
    const sum = all.reduce((total, one) => total + Number(one.amount), 0);
    return {value: lane.value, total: all.length, totals: {amount: {EUR: sum.toFixed(2)}},
      records: all.slice(from, from + per), cursor: from + per < all.length ? String(from + per) : null};
  });
  return {records: [], lanes};
};
// Verschieben ändert das Spaltenfeld. Die Anwendung verweigert den Versand
// unbezahlter Bestellungen. Die Karte kehrt zurück und der Grund wird gemeldet.
const move = ({record_id: id, value}) => {
  const order = ORDERS.find((one) => one.id === String(id));
  const log = document.querySelector('[data-view-log]');
  if (value === 'sent' && order.status !== 'paid') {
    log.textContent = `${order.title} wurde nicht versendet, weil die Zahlung fehlt`;
    return {answer: 'refused', reason: 'not-paid', message: 'Nur bezahlte Bestellungen können versendet werden'};
  }
  order.status = value;
  order.revision = String(Number(order.revision) + 1);
  log.textContent = `${order.title}: «${STATUS.find((lane) => lane.value === value).label}», gespeichert`;
  return {answer: 'applied', data: {records: [order]}};
};

const firstDay = new Date();
firstDay.setDate(1);
const ORDERS = Array.from({length: 18}, (_, index) => {
  const due = new Date(firstDay);
  due.setDate(1 + ((index * 5) % 27));
  return {
    id: `o${2001 + index}`, revision: '1', title: `Bestellung Nr. ${2001 + index}`,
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
        log.textContent = `Öffnen: ${order?.title ?? 'Datensatz'}: Die Anwendung öffnet die Datensatzkarte`;
        return {answer: 'applied'};
      }
      if (intent === 'record.set') return move(payload);
      if (intent !== 'query.change') return {answer: 'unavailable', reason: 'capability-not-provided'};
      const query = payload.query ?? {};
      const search = String(query.search ?? '').trim().toLowerCase();
      const found = ORDERS.filter((order) => !search || `${order.title} ${order.client}`.toLowerCase().includes(search));
      const [order] = query.sort ?? [];
      if (order) found.sort((a, b) => String(a[order.key]).localeCompare(String(b[order.key]), 'de', {numeric: true}) * (order.direction === 'desc' ? -1 : 1));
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
