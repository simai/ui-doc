// 주문 애플리케이션은 호스트 포트를 통해 <sf-view>에 서버처럼
// 응답합니다. 배치에 필요한 조회 범위를 담은 query.change,
// 이동에 대한 record.set, record.open를 처리합니다. 실제 페이지에서 raise()는
// 같은 의도를 서버에 보내고 같은 봉투의 응답을 반환합니다.
const pause = (ms = 150) => new Promise((done) => setTimeout(done, ms));
const isoDay = (at) => `${at.getFullYear()}-${String(at.getMonth() + 1).padStart(2, '0')}-${String(at.getDate()).padStart(2, '0')}`;
const STATUS = [
  {value: 'new', label: '신규', status: 'info'},
  {value: 'wait', label: '결제 대기', status: 'warning'},
  {value: 'paid', label: '결제 완료', status: 'success'},
  {value: 'sent', label: '발송됨', scheme: 'primary'},
];
const CLIENTS = ['로마스카 로마스카»', '시드니 시드니', '벡터 > 벡터»', '주식회사 북풍»', 'IP 쿠즈네츠', '제한된 ‘제한’»'];
const COLUMNS = [
  {key: 'title', label: '주문', role: 'title', sortable: true},
  {key: 'status', label: '상태', property_type: 'choice', options: STATUS},
  {key: 'client', label: '고객', sortable: true},
  {key: 'amount', label: '합계', property_type: 'money', currency: 'KRW', sortable: true},
  {key: 'due', label: '배송', property_type: 'date', sortable: true},
];
const LAYOUT = 'board';
// 응답으로 보드 설정을 받습니다. 주문 상태별 열, 카드당 필드
// 두 개, 열 헤더의 개수와 합계, 열당 카드 네 장입니다.
const OPTIONS = {lane_field: 'status', lanes: {order: STATUS.map((lane) => lane.value)}, empty_lanes: 'show',
  card_fields: ['client', 'amount'], totals: ['count', {sum: 'amount'}], per_lane: 4};
// The lane window: the first cards of every lane, its total and its sum, a
// cursor for «더 보기» (a query with window.lane asks one lane on).
const answer = (found, window) => {
  const per = OPTIONS.per_lane; // the application's own lane size
  const lanes = STATUS.filter((lane) => !window.lane || lane.value === window.lane).map((lane) => {
    const all = found.filter((one) => one.status === lane.value);
    const from = window.lane ? Number(window.cursor ?? 0) : 0;
    const sum = all.reduce((total, one) => total + Number(one.amount), 0);
    return {value: lane.value, total: all.length, totals: {amount: {KRW: sum.toFixed(2)}},
      records: all.slice(from, from + per), cursor: from + per < all.length ? String(from + per) : null};
  });
  return {records: [], lanes};
};
// 카드를 옮기면 열을 결정하는 필드가 바뀝니다. 애플리케이션은 결제되지 않은
// 주문의 발송을 거부합니다. 카드는 제자리로 돌아가고 거부 사유를 알립니다.
const move = ({record_id: id, value}) => {
  const order = ORDERS.find((one) => one.id === String(id));
  const log = document.querySelector('[data-view-log]');
  if (value === 'sent' && order.status !== 'paid') {
    log.textContent = `${order.title} 지불이 필요하지 않음 : 먼저 지불해야합니다.`;
    return {answer: 'refused', reason: 'not-paid', message: '지불된 주문만 받을 수 있습니다.'};
  }
  order.status = value;
  order.revision = String(Number(order.revision) + 1);
  log.textContent = `${order.title}: «${STATUS.find((lane) => lane.value === value).label}», 응용 프로그램이 유지`;
  return {answer: 'applied', data: {records: [order]}};
};

const firstDay = new Date();
firstDay.setDate(1);
const ORDERS = Array.from({length: 18}, (_, index) => {
  const due = new Date(firstDay);
  due.setDate(1 + ((index * 5) % 27));
  return {
    id: `o${2001 + index}`, revision: '1', title: `주문 № ${2001 + index}`,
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
        log.textContent = `열기 ${order?.title ?? '기록'}: 카드가 응용 프로그램을 열어줍니다.`;
        return {answer: 'applied'};
      }
      if (intent === 'record.set') return move(payload);
      if (intent !== 'query.change') return {answer: 'unavailable', reason: 'capability-not-provided'};
      const query = payload.query ?? {};
      const search = String(query.search ?? '').trim().toLowerCase();
      const found = ORDERS.filter((order) => !search || `${order.title} ${order.client}`.toLowerCase().includes(search));
      const [order] = query.sort ?? [];
      if (order) found.sort((a, b) => String(a[order.key]).localeCompare(String(b[order.key]), 'ru', {numeric: true}) * (order.direction === 'desc' ? -1 : 1));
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
