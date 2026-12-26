// 데이터 뷰는 호스트 포트에 연결한 애플리케이션에서 데이터를
// 받습니다. 여기서 애플리케이션은 레코드 배열을 담은 몇
// 줄의 JavaScript입니다. 실제 페이지에서 raise()는 같은 의도를
// 서버에 보내고 응답을 같은 봉투에 담아 반환합니다.
const PROJECTS = [
  {id: 1, name: '고객 포털', owner: '안나 벨로바', status: 'active', updated_at: '2026-10-01T09:00:00Z'},
  {id: 2, name: '상품 카탈로그', owner: '엘리야 오로프', status: 'paused', updated_at: '2026-09-21T14:30:00Z'},
  {id: 3, name: '모바일 앱', owner: '마리아 코토바', status: 'active', updated_at: '2026-10-12T11:15:00Z'},
  {id: 4, name: '내부 포털', owner: '안나 벨로바', status: 'done', updated_at: '2026-08-30T08:45:00Z'},
  {id: 5, name: '센터 지침', owner: '오레그 스미르노프', status: 'active', updated_at: '2026-10-14T16:20:00Z'},
  {id: 6, name: '지불 입구', owner: '엘리야 오로프', status: 'paused', updated_at: '2026-09-02T10:05:00Z'},
  {id: 7, name: '개인 사무실', owner: '마리아 코토바', status: 'done', updated_at: '2026-07-18T13:00:00Z'},
];

const COLUMNS = [
  {key: 'name', label: '프로젝트', role: 'title', sortable: true},
  {key: 'owner', label: '담당자', sortable: true},
  {key: 'status', label: '상태', property_type: 'choice', options: [
    {value: 'active', label: '일에서', color: 'primary'},
    {value: 'paused', label: '중단된', color: 'warning'},
    {value: 'done', label: '마무리', color: 'success'},
  ]},
  {key: 'updated_at', label: '변경', property_type: 'datetime', sortable: true},
];

// 애플리케이션 자체 작업 ID의 라벨입니다. 행에
// 제공할 작업은 해당 레코드의 `actions`에서 정합니다.
const ROW_ACTIONS = [{id: 'archive', label: '보관', icon: 'archive'}];

const dateFormat = new Intl.DateTimeFormat('ko-KR', {dateStyle: 'medium', timeStyle: 'short'});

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
      // 각 레코드의 값은 해당 열의 키 아래에 저장합니다.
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
      // 개인 레이어는 항상 리비전과 함께 전달합니다.
      // 열 설정은 해당 리비전을 기준으로 저장합니다.
      column_settings: {target: {kind: 'personal', revision: personal.revision}, layers: {personal}},
    };
  };

  const host = {
    version: '1.12.0',
    capabilities: ['row-actions', 'personal-column-settings'],
    async raise(intent, payload) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      if (intent === 'query.change') {
        if (scenario === 'refused') return {answer: 'refused', reason: 'forbidden', message: '프로젝트에 접근할 수 없습니다.', sequence: payload.sequence};
        if (scenario === 'unavailable') return {answer: 'unavailable', reason: 'server-error', sequence: payload.sequence};
        return {answer: 'applied', sequence: payload.sequence, data: answerQuery(payload)};
      }
      if (intent === 'record.open') {
        log.textContent = `기록을 열어 ${payload.record_ids.join(', ')}: 전환은 응용 프로그램`;
        return {answer: 'applied'};
      }
      if (intent === 'record.mutate' && payload.action_id === 'archive') {
        const changed = records.filter((record) => payload.record_ids.map(String).includes(String(record.id)));
        changed.forEach((record) => {
          record.status = 'done';
          record.revision = String(Number(record.revision) + 1);
          record.updated_at = new Date().toISOString();
        });
        log.textContent = `파일 보관함에: ${changed.map((record) => record.name).join(', ')}`;
        // 변경된 레코드만 반환하며 뷰는 해당 행만 다시 그립니다.
        return {answer: 'applied', data: {records: changed.map((record) => ({...record, actions: ['view']}))}};
      }
      if (intent === 'settings.save_personal') {
        if (String(payload.base_revision) !== personal.revision) return {answer: 'conflict', reason: 'stale-revision'};
        personal = {revision: String(Number(personal.revision) + 1), columns: payload.columnSettings ?? {}};
        return {answer: 'applied', data: {column_settings: {target: {kind: 'personal', revision: personal.revision}, layers: {personal}}}};
      }
      // 애플리케이션에서 지원하지 않는 의도입니다.
      return {answer: 'unavailable', reason: 'capability-not-provided'};
    },
    // 셀의 날짜는 애플리케이션이 저장합니다.
    formatFieldValue(field, value) {
      if (field?.property_type !== 'datetime' && field?.type !== 'datetime') return undefined;
      return value ? dateFormat.format(new Date(value)) : '';
    },
  };

  view.setHostPort(host);
  // 선택한 답변에는 `active`가 표시되며 aria-pressed로 접근성 상태를 알립니다.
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
