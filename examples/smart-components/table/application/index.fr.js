// Une application pilote la vue via son port. Ici, un tableau JavaScript contient les enregistrements. En production, raise() transmet les mêmes intentions au serveur et renvoie sa réponse dans la même enveloppe.
const PROJECTS = [
  {id: 1, name: 'Portail client', owner: 'Anne Moreau', status: 'active', updated_at: '2026-10-01T09:00:00Z'},
  {id: 2, name: 'Catalogue de produits', owner: 'Émile Moreau', status: 'paused', updated_at: '2026-09-21T14:30:00Z'},
  {id: 3, name: 'Application mobile', owner: 'Marie Martin', status: 'active', updated_at: '2026-10-12T11:15:00Z'},
  {id: 4, name: 'Portail interne', owner: 'Anne Moreau', status: 'done', updated_at: '2026-08-30T08:45:00Z'},
  {id: 5, name: 'Centre d’aide', owner: 'Olivier Bernard', status: 'active', updated_at: '2026-10-14T16:20:00Z'},
  {id: 6, name: 'Passerelle de paiement', owner: 'Émile Moreau', status: 'paused', updated_at: '2026-09-02T10:05:00Z'},
  {id: 7, name: 'Espace personnel', owner: 'Marie Martin', status: 'done', updated_at: '2026-07-18T13:00:00Z'},
];

const COLUMNS = [
  {key: 'name', label: 'Projet', role: 'title', sortable: true},
  {key: 'owner', label: 'Responsable', sortable: true},
  {key: 'status', label: 'État', property_type: 'choice', options: [
    {value: 'active', label: 'En cours', color: 'primary'},
    {value: 'paused', label: 'Suspendu', color: 'warning'},
    {value: 'done', label: 'Terminé', color: 'success'},
  ]},
  {key: 'updated_at', label: 'Modifié', property_type: 'datetime', sortable: true},
];

// Libellés associés aux identifiants d’action de l’application. Le champ `actions` de chaque enregistrement détermine les actions proposées.
const ROW_ACTIONS = [{id: 'archive', label: 'Archiver', icon: 'archive'}];

const dateFormat = new Intl.DateTimeFormat('fr-FR', {dateStyle: 'medium', timeStyle: 'short'});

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
      rows = [...rows].sort((a, b) => String(a[order.key]).localeCompare(String(b[order.key]), 'fr')
        * (order.direction === 'desc' ? -1 : 1));
    }
    const start = (query.page - 1) * query.per_page;
    return {
      columns: COLUMNS,
      // Les valeurs d’un enregistrement sont indexées par les clés des colonnes.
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
      // La réponse contient toujours la configuration personnelle et sa révision, qui sert de référence lors de l’enregistrement des colonnes.
      column_settings: {target: {kind: 'personal', revision: personal.revision}, layers: {personal}},
    };
  };

  const host = {
    version: '1.12.0',
    capabilities: ['row-actions', 'personal-column-settings'],
    async raise(intent, payload) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      if (intent === 'query.change') {
        if (scenario === 'refused') return {answer: 'refused', reason: 'forbidden', message: 'Accès aux projets refusé', sequence: payload.sequence};
        if (scenario === 'unavailable') return {answer: 'unavailable', reason: 'server-error', sequence: payload.sequence};
        return {answer: 'applied', sequence: payload.sequence, data: answerQuery(payload)};
      }
      if (intent === 'record.open') {
        log.textContent = `Ouvrir l’enregistrement ${payload.record_ids.join(', ')}: l’application gère la navigation`;
        return {answer: 'applied'};
      }
      if (intent === 'record.mutate' && payload.action_id === 'archive') {
        const changed = records.filter((record) => payload.record_ids.map(String).includes(String(record.id)));
        changed.forEach((record) => {
          record.status = 'done';
          record.revision = String(Number(record.revision) + 1);
          record.updated_at = new Date().toISOString();
        });
        log.textContent = `Archivé: ${changed.map((record) => record.name).join(', ')}`;
        // La vue actualise uniquement les lignes des enregistrements modifiés.
        return {answer: 'applied', data: {records: changed.map((record) => ({...record, actions: ['view']}))}};
      }
      if (intent === 'settings.save_personal') {
        if (String(payload.base_revision) !== personal.revision) return {answer: 'conflict', reason: 'stale-revision'};
        personal = {revision: String(Number(personal.revision) + 1), columns: payload.columnSettings ?? {}};
        return {answer: 'applied', data: {column_settings: {target: {kind: 'personal', revision: personal.revision}, layers: {personal}}}};
      }
      // Cette application ne prend pas cette intention en charge.
      return {answer: 'unavailable', reason: 'capability-not-provided'};
    },
    // L’application choisit le format des dates dans les cellules.
    formatFieldValue(field, value) {
      if (field?.property_type !== 'datetime' && field?.type !== 'datetime') return undefined;
      return value ? dateFormat.format(new Date(value)) : '';
    },
  };

  view.setHostPort(host);
  // L’attribut `active` indique la réponse sélectionnée. Le lecteur d’écran l’annonce avec aria-pressed.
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
