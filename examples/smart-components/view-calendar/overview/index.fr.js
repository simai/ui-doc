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
const LAYOUT = 'calendar';
// La réponse configure le calendrier : date de livraison, couleur du statut, client sous le titre et trois commandes par jour.
const OPTIONS = {date_field: 'due', color_field: 'status', event_fields: ['client', 'amount'], per_day: 3,
  modes: ['month', 'week', 'list'], undated: 'none'};
// La fenêtre {range: [from, to)} contient les enregistrements datés des jours visibles, borne de fin exclue.
const answer = (found, window) => {
  if (window.undated) return {records: [], total: 0};
  const [from, to] = window.range ?? ['0000-00-00', '9999-99-99'];
  const records = found.filter((one) => one.due >= from && one.due < to);
  return {records, total: records.length};
};
// Déplacer une commande change sa date. L’application refuse une livraison le dimanche et remet la commande à sa date précédente.
const move = ({record_id: id, value}) => {
  const order = ORDERS.find((one) => one.id === String(id));
  const log = document.querySelector('[data-view-log]');
  const day = String(value).slice(0, 10);
  if (new Date(`${day}T12:00:00`).getDay() === 0) {
    log.textContent = `${order.title}: aucune livraison le dimanche`;
    return {answer: 'refused', reason: 'sunday', message: 'Pas de livraison le dimanche'};
  }
  order.due = day;
  order.revision = String(Number(order.revision) + 1);
  log.textContent = `${order.title}: livraison ${new Date(`${day}T12:00:00`).toLocaleDateString('fr-FR')}, l’application a enregistré`;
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
