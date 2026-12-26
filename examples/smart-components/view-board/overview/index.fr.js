// Cette application de commandes répond au port de <sf-view> comme le ferait un serveur : query.change pour la fenêtre de la vue, record.set pour un déplacement et record.open pour l’ouverture. En production, raise() transmet les mêmes intentions au serveur et renvoie sa réponse dans la même enveloppe.
const pause = (ms = 150) => new Promise((done) => setTimeout(done, ms));
const isoDay = (at) => `${at.getFullYear()}-${String(at.getMonth() + 1).padStart(2, '0')}-${String(at.getDate()).padStart(2, '0')}`;
const STATUS = [
  {value: 'new', label: 'Nouvelle', status: 'info'},
  {value: 'wait', label: 'En attente de paiement', status: 'warning'},
  {value: 'paid', label: 'Payée', status: 'success'},
  {value: 'sent', label: 'Expédiée', scheme: 'primary'},
];
const CLIENTS = ['Société « Marguerite »', 'Atelier Dubois', 'Société « Vecteur »', 'Société « Nord »', 'Atelier Martin', 'Société « Granit »'];
const COLUMNS = [
  {key: 'title', label: 'Commande', role: 'title', sortable: true},
  {key: 'status', label: 'État', property_type: 'choice', options: STATUS},
  {key: 'client', label: 'Client', sortable: true},
  {key: 'amount', label: 'Montant', property_type: 'money', currency: 'EUR', sortable: true},
  {key: 'due', label: 'Livraison', property_type: 'date', sortable: true},
];
const LAYOUT = 'board';
// La réponse configure le tableau : colonnes par statut, deux champs par carte, nombre et montant total dans chaque en-tête, quatre cartes par colonne.
const OPTIONS = {lane_field: 'status', lanes: {order: STATUS.map((lane) => lane.value)}, empty_lanes: 'show',
  card_fields: ['client', 'amount'], totals: ['count', {sum: 'amount'}], per_lane: 4};
// La fenêtre inclut les premières cartes, le nombre total, la somme et le curseur de chaque colonne. « Afficher plus » demande la suite d’une colonne via window.lane.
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
// Déplacer une carte change le champ de la colonne. L’application refuse d’expédier une commande impayée. La carte reprend sa place et le motif du refus est annoncé.
const move = ({record_id: id, value}) => {
  const order = ORDERS.find((one) => one.id === String(id));
  const log = document.querySelector('[data-view-log]');
  if (value === 'sent' && order.status !== 'paid') {
    log.textContent = `${order.title} non expédiée : le paiement est requis`;
    return {answer: 'refused', reason: 'not-paid', message: 'Seule une commande payée peut être expédiée'};
  }
  order.status = value;
  order.revision = String(Number(order.revision) + 1);
  log.textContent = `${order.title}: «${STATUS.find((lane) => lane.value === value).label}», l’application a enregistré`;
  return {answer: 'applied', data: {records: [order]}};
};

const firstDay = new Date();
firstDay.setDate(1);
const ORDERS = Array.from({length: 18}, (_, index) => {
  const due = new Date(firstDay);
  due.setDate(1 + ((index * 5) % 27));
  return {
    id: `o${2001 + index}`, revision: '1', title: `Commande № ${2001 + index}`,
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
        log.textContent = `Ouvrir ${order?.title ?? 'enregistrement'}: l’application ouvre la fiche`;
        return {answer: 'applied'};
      }
      if (intent === 'record.set') return move(payload);
      if (intent !== 'query.change') return {answer: 'unavailable', reason: 'capability-not-provided'};
      const query = payload.query ?? {};
      const search = String(query.search ?? '').trim().toLowerCase();
      const found = ORDERS.filter((order) => !search || `${order.title} ${order.client}`.toLowerCase().includes(search));
      const [order] = query.sort ?? [];
      if (order) found.sort((a, b) => String(a[order.key]).localeCompare(String(b[order.key]), 'fr', {numeric: true}) * (order.direction === 'desc' ? -1 : 1));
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
