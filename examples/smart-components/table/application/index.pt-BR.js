// Uma visão de dados conduzida por uma aplicação através de seu porta de acolhimento. O
// "aplicação" aqui está algumas linhas de JavaScript com uma série de registros; em
// uma página real raise() envia as mesmas intenções para o servidor e retorna sua
// resposta no mesmo envelope.
const PROJECTS = [
  {id: 1, name: 'Portal do cliente', owner: 'Ana Barbosa', status: 'active', updated_at: '2026-10-01T09:00:00Z'},
  {id: 2, name: 'Catálogo de produtos', owner: 'Ícaro Oliveira', status: 'paused', updated_at: '2026-09-21T14:30:00Z'},
  {id: 3, name: 'Aplicativo móvel', owner: 'Maria Costa', status: 'active', updated_at: '2026-10-12T11:15:00Z'},
  {id: 4, name: 'Portal interno', owner: 'Ana Barbosa', status: 'done', updated_at: '2026-08-30T08:45:00Z'},
  {id: 5, name: 'Central de ajuda', owner: 'Olavo Silva', status: 'active', updated_at: '2026-10-14T16:20:00Z'},
  {id: 6, name: 'Gateway de pagamento', owner: 'Ícaro Oliveira', status: 'paused', updated_at: '2026-09-02T10:05:00Z'},
  {id: 7, name: 'Minha conta', owner: 'Maria Costa', status: 'done', updated_at: '2026-07-18T13:00:00Z'},
];

const COLUMNS = [
  {key: 'name', label: 'Projeto', role: 'title', sortable: true},
  {key: 'owner', label: 'Responsável', sortable: true},
  {key: 'status', label: 'Estado', property_type: 'choice', options: [
    {value: 'active', label: 'Em andamento', color: 'primary'},
    {value: 'paused', label: 'Pausado', color: 'warning'},
    {value: 'done', label: 'Concluído', color: 'success'},
  ]},
  {key: 'updated_at', label: 'Modificado em', property_type: 'datetime', sortable: true},
];

// rótulos para os próprios IDs de ação do aplicativo; quais ações uma linha oferece
// still that record's `actions`.
const ROW_ACTIONS = [{id: 'archive', label: 'Arquivar', icon: 'archive'}];

const dateFormat = new Intl.DateTimeFormat('pt-BR', {dateStyle: 'medium', timeStyle: 'short'});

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
      rows = [...rows].sort((a, b) => String(a[order.key]).localeCompare(String(b[order.key]), 'pt-BR')
        * (order.direction === 'desc' ? -1 : 1));
    }
    const start = (query.page - 1) * query.per_page;
    return {
      columns: COLUMNS,
      // Os valores de um registro ficam sob as chaves de suas colunas.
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
      // A camada pessoal é sempre enviada, com sua revisão: uma
      // column settings is written against it.
      column_settings: {target: {kind: 'personal', revision: personal.revision}, layers: {personal}},
    };
  };

  const host = {
    version: '1.12.0',
    capabilities: ['row-actions', 'personal-column-settings'],
    async raise(intent, payload) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      if (intent === 'query.change') {
        if (scenario === 'refused') return {answer: 'refused', reason: 'forbidden', message: 'Sem acesso aos projetos', sequence: payload.sequence};
        if (scenario === 'unavailable') return {answer: 'unavailable', reason: 'server-error', sequence: payload.sequence};
        return {answer: 'applied', sequence: payload.sequence, data: answerQuery(payload)};
      }
      if (intent === 'record.open') {
        log.textContent = `Abrir registro ${payload.record_ids.join(', ')}: a aplicação faz a navegação`;
        return {answer: 'applied'};
      }
      if (intent === 'record.mutate' && payload.action_id === 'archive') {
        const changed = records.filter((record) => payload.record_ids.map(String).includes(String(record.id)));
        changed.forEach((record) => {
          record.status = 'done';
          record.revision = String(Number(record.revision) + 1);
          record.updated_at = new Date().toISOString();
        });
        log.textContent = `Arquivado: ${changed.map((record) => record.name).join(', ')}`;
        // Apenas os registros alterados: a visão reescreve exatamente essas linhas.
        return {answer: 'applied', data: {records: changed.map((record) => ({...record, actions: ['view']}))}};
      }
      if (intent === 'settings.save_personal') {
        if (String(payload.base_revision) !== personal.revision) return {answer: 'conflict', reason: 'stale-revision'};
        personal = {revision: String(Number(personal.revision) + 1), columns: payload.columnSettings ?? {}};
        return {answer: 'applied', data: {column_settings: {target: {kind: 'personal', revision: personal.revision}, layers: {personal}}}};
      }
      // Uma intenção que este aplicativo não fornece.
      return {answer: 'unavailable', reason: 'capability-not-provided'};
    },
    // As datas nas células são o aplicativo para escrever.
    formatFieldValue(field, value) {
      if (field?.property_type !== 'datetime' && field?.type !== 'datetime') return undefined;
      return value ? dateFormat.format(new Date(value)) : '';
    },
  };

  view.setHostPort(host);
  // A resposta selecionada recebe `active` e é anunciada com aria-pressed.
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
