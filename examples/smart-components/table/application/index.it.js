// L’applicazione controlla la vista tramite la porta. Qui i record si trovano in un array JavaScript. In produzione raise() trasmette le stesse richieste al server e restituisce la risposta nello stesso formato.
const PROJECTS = [
  {id: 1, name: 'Portale clienti', owner: 'Anna Moretti', status: 'active', updated_at: '2026-10-01T09:00:00Z'},
  {id: 2, name: 'Catalogo prodotti', owner: 'Emilio Moretti', status: 'paused', updated_at: '2026-09-21T14:30:00Z'},
  {id: 3, name: 'App mobile', owner: 'Maria Martini', status: 'active', updated_at: '2026-10-12T11:15:00Z'},
  {id: 4, name: 'Portale interno', owner: 'Anna Moretti', status: 'done', updated_at: '2026-08-30T08:45:00Z'},
  {id: 5, name: 'Centro assistenza', owner: 'Oliviero Bernardi', status: 'active', updated_at: '2026-10-14T16:20:00Z'},
  {id: 6, name: 'Gateway di pagamento', owner: 'Emilio Moretti', status: 'paused', updated_at: '2026-09-02T10:05:00Z'},
  {id: 7, name: 'Area personale', owner: 'Maria Martini', status: 'done', updated_at: '2026-07-18T13:00:00Z'},
];

const COLUMNS = [
  {key: 'name', label: 'Progetto', role: 'title', sortable: true},
  {key: 'owner', label: 'Responsabile', sortable: true},
  {key: 'status', label: 'Stato', property_type: 'choice', options: [
    {value: 'active', label: 'In corso', color: 'primary'},
    {value: 'paused', label: 'Sospeso', color: 'warning'},
    {value: 'done', label: 'Completato', color: 'success'},
  ]},
  {key: 'updated_at', label: 'Modificato', property_type: 'datetime', sortable: true},
];

// Etichette associate agli identificatori delle azioni dell’applicazione. Il campo `actions` di ogni record indica le azioni da proporre.
const ROW_ACTIONS = [{id: 'archive', label: 'Archivia', icon: 'archive'}];

const dateFormat = new Intl.DateTimeFormat('it-IT', {dateStyle: 'medium', timeStyle: 'short'});

const initializeApplicationView = async () => {
  const root = document.querySelector('[data-application-demo]');
  if (!root || root.dataset.exampleReady === 'true') return;
  await customElements.whenDefined('sf-view');
  root.dataset.exampleReady = 'true';

  const view = root.querySelector('sf-view');
  const log = root.querySelector('[data-application-log]');
  let scenario = 'normal';
  const records = PROJECTS.map((project) => ({...project, revision: '1'}));
  let personal = {revision: '1', columns: {}};

  const answerQuery = ({query}) => {
    const search = query.search.trim().toLowerCase();
    let rows = records.filter((record) => !search || record.name.toLowerCase().includes(search));
    const [order] = query.sort;
    if (order) {
      rows = [...rows].sort((a, b) => String(a[order.key]).localeCompare(String(b[order.key]), 'it')
        * (order.direction === 'desc' ? -1 : 1));
    }
    const start = (query.page - 1) * query.per_page;
    return {
      columns: COLUMNS,
      // I valori dei record sono indicizzati dalle chiavi delle colonne.
      records: rows.slice(start, start + query.per_page).map((record) => ({
        ...record,
        actions: record.status === 'done' ? ['view'] : ['view', 'archive'],
      })),
      total: rows.length,
      row_actions: ROW_ACTIONS,
      echo: {
        filters_chosen: query.filters, filters: query.filters, filters_rejected: [],
        search: query.search, sort: query.sort, page: query.page, per_page: query.per_page,
      },
      // La risposta include sempre la configurazione personale e la sua revisione, che funge da riferimento quando si salvano le colonne.
      column_settings: {target: {kind: 'personal', revision: personal.revision}, layers: {personal}},
    };
  };

  const host = {
    version: '1.12.0',
    capabilities: ['row-actions', 'personal-column-settings'],
    async raise(intent, payload) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      if (intent === 'query.change') {
        if (scenario === 'refused') return {answer: 'refused', reason: 'forbidden', message: 'Accesso ai progetti negato', sequence: payload.sequence};
        if (scenario === 'unavailable') return {answer: 'unavailable', reason: 'server-error', sequence: payload.sequence};
        return {answer: 'applied', sequence: payload.sequence, data: answerQuery(payload)};
      }
      if (intent === 'record.open') {
        log.textContent = `Apri il record ${payload.record_ids.join(', ')}: la navigazione è gestita dall’applicazione`;
        return {answer: 'applied'};
      }
      if (intent === 'record.mutate' && payload.action_id === 'archive') {
        const changed = records.filter((record) => payload.record_ids.map(String).includes(String(record.id)));
        changed.forEach((record) => {
          record.status = 'done';
          record.revision = String(Number(record.revision) + 1);
          record.updated_at = new Date().toISOString();
        });
        log.textContent = `Archiviato: ${changed.map((record) => record.name).join(', ')}`;
        // La vista aggiorna solo le righe dei record modificati.
        return {answer: 'applied', data: {records: changed.map((record) => ({...record, actions: ['view']}))}};
      }
      if (intent === 'settings.save_personal') {
        if (String(payload.base_revision) !== personal.revision) return {answer: 'conflict', reason: 'stale-revision'};
        personal = {revision: String(Number(personal.revision) + 1), columns: payload.columnSettings ?? {}};
        return {answer: 'applied', data: {column_settings: {target: {kind: 'personal', revision: personal.revision}, layers: {personal}}}};
      }
      // L’applicazione non supporta questa richiesta.
      return {answer: 'unavailable', reason: 'capability-not-provided'};
    },
    // L’applicazione sceglie il formato delle date nelle celle.
    formatFieldValue(field, value) {
      if (field?.property_type !== 'datetime' && field?.type !== 'datetime') return undefined;
      return value ? dateFormat.format(new Date(value)) : '';
    },
  };

  view.setHostPort(host);
  // L’attributo `active` indica la risposta selezionata. Il lettore di schermo la annuncia tramite aria-pressed.
  root.querySelector('[data-scenarios]').addEventListener('click', (event) => {
    const button = event.target.closest('[data-scenario]');
    if (!button) return;
    scenario = button.dataset.scenario;
    root.querySelectorAll('[data-scenario]').forEach((item) => {
      const pressed = item === button;
      item.classList.toggle('active', pressed);
      item.setAttribute('aria-pressed', String(pressed));
    });
    view.refresh();
  });
};

initializeApplicationView();
