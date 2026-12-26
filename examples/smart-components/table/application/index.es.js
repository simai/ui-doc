// Esta aplicación de ejemplo es una matriz de registros en memoria. En una página real, raise() envía las mismas solicitudes al servidor y devuelve su respuesta con la misma estructura.
const PROJECTS = [
  {id: 1, name: 'Portal del cliente', owner: 'Ana Belova', status: 'active', updated_at: '2026-10-01T09:00:00Z'},
  {id: 2, name: 'Catálogo de productos', owner: 'Iliá Orlov', status: 'paused', updated_at: '2026-09-21T14:30:00Z'},
  {id: 3, name: 'Aplicación móvil', owner: 'María Kotova', status: 'active', updated_at: '2026-10-12T11:15:00Z'},
  {id: 4, name: 'Portal interno', owner: 'Ana Belova', status: 'done', updated_at: '2026-08-30T08:45:00Z'},
  {id: 5, name: 'Centro de ayuda', owner: 'Oleg Smirnov', status: 'active', updated_at: '2026-10-14T16:20:00Z'},
  {id: 6, name: 'Pasarela de pago', owner: 'Iliá Orlov', status: 'paused', updated_at: '2026-09-02T10:05:00Z'},
  {id: 7, name: 'Mi cuenta', owner: 'María Kotova', status: 'done', updated_at: '2026-07-18T13:00:00Z'},
];

const COLUMNS = [
  {key: 'name', label: 'Proyecto', role: 'title', sortable: true},
  {key: 'owner', label: 'Responsable', sortable: true},
  {key: 'status', label: 'Estado', property_type: 'choice', options: [
    {value: 'active', label: 'En curso', color: 'primary'},
    {value: 'paused', label: 'En pausa', color: 'warning'},
    {value: 'done', label: 'Finalizado', color: 'success'},
  ]},
  {key: 'updated_at', label: 'Modificado', property_type: 'datetime', sortable: true},
];

// Etiquetas de las acciones de la aplicación. Las acciones disponibles en cada fila las indica el registro en actions.
const ROW_ACTIONS = [{id: 'archive', label: 'Archivar', icon: 'archive'}];

const dateFormat = new Intl.DateTimeFormat('es-ES', {dateStyle: 'medium', timeStyle: 'short'});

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
      rows = [...rows].sort((a, b) => String(a[order.key]).localeCompare(String(b[order.key]), 'ru')
        * (order.direction === 'desc' ? -1 : 1));
    }
    const start = (query.page - 1) * query.per_page;
    return {
      columns: COLUMNS,
      // Los valores del registro usan las claves de sus columnas.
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
      // Se envía la capa personal con su revisión para poder guardar la configuración de las columnas sobre esa versión.
      column_settings: {target: {kind: 'personal', revision: personal.revision}, layers: {personal}},
    };
  };

  const host = {
    version: '1.12.0',
    capabilities: ['row-actions', 'personal-column-settings'],
    async raise(intent, payload) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      if (intent === 'query.change') {
        if (scenario === 'refused') return {answer: 'refused', reason: 'forbidden', message: 'Sin acceso a los proyectos', sequence: payload.sequence};
        if (scenario === 'unavailable') return {answer: 'unavailable', reason: 'server-error', sequence: payload.sequence};
        return {answer: 'applied', sequence: payload.sequence, data: answerQuery(payload)};
      }
      if (intent === 'record.open') {
        log.textContent = `Abrir registro ${payload.record_ids.join(', ')}: la aplicación gestiona la navegación`;
        return {answer: 'applied'};
      }
      if (intent === 'record.mutate' && payload.action_id === 'archive') {
        const changed = records.filter((record) => payload.record_ids.map(String).includes(String(record.id)));
        changed.forEach((record) => {
          record.status = 'done';
          record.revision = String(Number(record.revision) + 1);
          record.updated_at = new Date().toISOString();
        });
        log.textContent = `Archivado: ${changed.map((record) => record.name).join(', ')}`;
        // La vista actualiza únicamente las filas cuyos registros han cambiado.
        return {answer: 'applied', data: {records: changed.map((record) => ({...record, actions: ['view']}))}};
      }
      if (intent === 'settings.save_personal') {
        if (String(payload.base_revision) !== personal.revision) return {answer: 'conflict', reason: 'stale-revision'};
        personal = {revision: String(Number(personal.revision) + 1), columns: payload.columnSettings ?? {}};
        return {answer: 'applied', data: {column_settings: {target: {kind: 'personal', revision: personal.revision}, layers: {personal}}}};
      }
      // Esta aplicación no implementa esa solicitud.
      return {answer: 'unavailable', reason: 'capability-not-provided'};
    },
    // La aplicación da formato a las fechas de las celdas.
    formatFieldValue(field, value) {
      if (field?.property_type !== 'datetime' && field?.type !== 'datetime') return undefined;
      return value ? dateFormat.format(new Date(value)) : '';
    },
  };

  view.setHostPort(host);
  // active indica la opción elegida y aria-pressed comunica su estado.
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
