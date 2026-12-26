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
const LAYOUT = 'cards';
// The cards' settings come in the answer: the title, four fields one per row,
// the smallest card, «더 보기» after six cards.
const OPTIONS = {title_field: 'title', card_fields: ['status', 'client', 'amount', 'due'], size: 's', more: 'button', per_page: 6};
// A page of cards: window {page}; the page size is the application's own
// (six), «더 보기» asks the next page.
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
        echo: {filters: {}, search: query.search ?? '', sort: query.sort ?? [], page: query.page ?? 1, per_page: OPTIONS.per_page},
        ...answer(found, query.window ?? {}),
      }};
    },
  };
  view.setHostPort(host);
};

initializeExample();
