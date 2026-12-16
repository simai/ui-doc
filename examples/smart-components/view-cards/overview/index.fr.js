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
const LAYOUT = 'cards';
// La réponse configure les cartes : titre, quatre champs sur des lignes distinctes, taille minimale et bouton « Afficher plus » après six cartes.
const OPTIONS = {title_field: 'title', card_fields: ['status', 'client', 'amount', 'due'], size: 's', more: 'button', per_page: 6};
// La fenêtre {page} désigne une page de cartes. L’application fixe la taille à six. « Afficher plus » demande la page suivante.
const answer = (found, window) => {
  const per = OPTIONS.per_page;
  const start = ((window.page ?? 1) - 1) * per;
  return {records: found.slice(start, start + per), has_next: start + per < found.length};
};
const move = () => ({answer: 'unavailable', reason: 'capability-not-provided'});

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
        echo: {filters: {}, search: query.search ?? '', sort: query.sort ?? [], page: query.page ?? 1, per_page: OPTIONS.per_page},
        ...answer(found, query.window ?? {}),
      }};
    },
  };
  view.setHostPort(host);
};

initializeExample();
