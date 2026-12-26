// Die Beispielanwendung hält ihre Datensätze lokal. In einer produktiven
// Anwendung sendet raise() dieselben Anfragen an den Server.
const PROJECTS = [
  {id: 1, name: 'Kundenportal', owner: 'Anna Becker', status: 'active', updated_at: '2026-10-01T09:00:00Z'},
  {id: 2, name: 'Produktkatalog', owner: 'Leon Wagner', status: 'paused', updated_at: '2026-09-21T14:30:00Z'},
  {id: 3, name: 'Mobile App', owner: 'Maria Hoffmann', status: 'active', updated_at: '2026-10-12T11:15:00Z'},
  {id: 4, name: 'Internes Portal', owner: 'Anna Becker', status: 'done', updated_at: '2026-08-30T08:45:00Z'},
  {id: 5, name: 'Hilfecenter', owner: 'Paul Richter', status: 'active', updated_at: '2026-10-14T16:20:00Z'},
  {id: 6, name: 'Zahlungsschnittstelle', owner: 'Leon Wagner', status: 'paused', updated_at: '2026-09-02T10:05:00Z'},
  {id: 7, name: 'Persönlicher Bereich', owner: 'Maria Hoffmann', status: 'done', updated_at: '2026-07-18T13:00:00Z'},
];

const COLUMNS = [
  {key: 'name', label: 'Projekt', role: 'title', sortable: true},
  {key: 'owner', label: 'Verantwortlich', sortable: true},
  {key: 'status', label: 'Status', property_type: 'choice', options: [
    {value: 'active', label: 'In Arbeit', color: 'primary'},
    {value: 'paused', label: 'Pausiert', color: 'warning'},
    {value: 'done', label: 'Abgeschlossen', color: 'success'},
  ]},
  {key: 'updated_at', label: 'Geändert am', property_type: 'datetime', sortable: true},
];

// Beschriftungen der Aktionen. Die Liste `actions` jedes Datensatzes
// legt fest, welche Aktionen seine Zeile anbietet.
const ROW_ACTIONS = [{id: 'archive', label: 'Archivieren', icon: 'archive'}];

const dateFormat = new Intl.DateTimeFormat('de-DE', {dateStyle: 'medium', timeStyle: 'short'});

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
      rows = [...rows].sort((a, b) => String(a[order.key]).localeCompare(String(b[order.key]), 'de')
        * (order.direction === 'desc' ? -1 : 1));
    }
    const start = (query.page - 1) * query.per_page;
    return {
      columns: COLUMNS,
      // Die Feldschlüssel eines Datensatzes entsprechen den Spaltenschlüsseln.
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
      // Beim Speichern der Spalteneinstellungen wird die Revision
      // der persönlichen Ebene verwendet.
      column_settings: {target: {kind: 'personal', revision: personal.revision}, layers: {personal}},
    };
  };

  const host = {
    version: '1.12.0',
    capabilities: ['row-actions', 'personal-column-settings'],
    async raise(intent, payload) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      if (intent === 'query.change') {
        if (scenario === 'refused') return {answer: 'refused', reason: 'forbidden', message: 'Kein Zugriff auf Projekte', sequence: payload.sequence};
        if (scenario === 'unavailable') return {answer: 'unavailable', reason: 'server-error', sequence: payload.sequence};
        return {answer: 'applied', sequence: payload.sequence, data: answerQuery(payload)};
      }
      if (intent === 'record.open') {
        log.textContent = `Datensatz öffnen ${payload.record_ids.join(', ')}: Die Anwendung wechselt zur Zielseite`;
        return {answer: 'applied'};
      }
      if (intent === 'record.mutate' && payload.action_id === 'archive') {
        const changed = records.filter((record) => payload.record_ids.map(String).includes(String(record.id)));
        changed.forEach((record) => {
          record.status = 'done';
          record.revision = String(Number(record.revision) + 1);
          record.updated_at = new Date().toISOString();
        });
        log.textContent = `Archiviert: ${changed.map((record) => record.name).join(', ')}`;
        // Die Ansicht aktualisiert nur die Zeilen der geänderten Datensätze.
        return {answer: 'applied', data: {records: changed.map((record) => ({...record, actions: ['view']}))}};
      }
      if (intent === 'settings.save_personal') {
        if (String(payload.base_revision) !== personal.revision) return {answer: 'conflict', reason: 'stale-revision'};
        personal = {revision: String(Number(personal.revision) + 1), columns: payload.columnSettings ?? {}};
        return {answer: 'applied', data: {column_settings: {target: {kind: 'personal', revision: personal.revision}, layers: {personal}}}};
      }
      // Diese Anfrage unterstützt die Beispielanwendung nicht.
      return {answer: 'unavailable', reason: 'capability-not-provided'};
    },
    // Die Anwendung formatiert die Datumswerte in den Zellen.
    formatFieldValue(field, value) {
      if (field?.property_type !== 'datetime' && field?.type !== 'datetime') return undefined;
      return value ? dateFormat.format(new Date(value)) : '';
    },
  };

  view.setHostPort(host);
  // Der aktive Zustand der Schaltfläche wird über active und aria-pressed angezeigt.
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
