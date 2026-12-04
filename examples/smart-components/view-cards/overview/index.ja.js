// 注文の「適用」という形で、サーバーのように、<sf-view> を応答し、クエリ、変更、レイアウトのウィンドウ、レコードのセット、レコードのオープンといった操作を行う。実際のページでは、raise() が同じ意図をサーバーに送信し、同じ形式で応答を受け取る。
const pause = (ms = 150) => new Promise((done) => setTimeout(done, ms));
const isoDay = (at) => `${at.getFullYear()}-${String(at.getMonth() + 1).padStart(2, '0')}-${String(at.getDate()).padStart(2, '0')}`;
const STATUS = [
  {value: 'new', label: '新しい', status: 'info'},
  {value: 'wait', label: '支払い待ち', status: 'warning'},
  {value: 'paid', label: '支払済み', status: 'success'},
  {value: 'sent', label: '送信されました', scheme: 'primary'},
];
const CLIENTS = ['株式会社ひなぎく」', 'シドロフのIP', 'ヴェクトル」', '株式会社北商事」', 'クズネツォフ', '花崗株式会社」'];
const COLUMNS = [
  {key: 'title', label: '注文', role: 'title', sortable: true},
  {key: 'status', label: '状態', property_type: 'choice', options: STATUS},
  {key: 'client', label: 'クライアント', sortable: true},
  {key: 'amount', label: '合計', property_type: 'money', currency: 'JPY', sortable: true},
  {key: 'due', label: '配送', property_type: 'date', sortable: true},
];
const LAYOUT = 'cards';
// カードのレイアウトは、答えの中にあります。タイトル、4つのフィールド（1行に1つずつ）、最小のカード、6枚表示した後に「もっと見る」という表示。
const OPTIONS = {title_field: 'title', card_fields: ['status', 'client', 'amount', 'due'], size: 's', more: 'button', per_page: 6};
// カードの一ページ：{ページ}。このページのサイズはアプリケーション固有のサイズ（6）。「もっと見る」は次のページを表示します。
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
    id: `o${2001 + index}`, revision: '1', title: `注文 № ${2001 + index}`,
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
        log.textContent = `開く ${order?.title ?? '記録'}: カードがアプリを開く`;
        return {answer: 'applied'};
      }
      if (intent === 'record.set') return move(payload);
      if (intent !== 'query.change') return {answer: 'unavailable', reason: 'capability-not-provided'};
      const query = payload.query ?? {};
      const search = String(query.search ?? '').trim().toLowerCase();
      const found = ORDERS.filter((order) => !search || `${order.title} ${order.client}`.toLowerCase().includes(search));
      const [order] = query.sort ?? [];
      if (order) found.sort((a, b) => String(a[order.key]).localeCompare(String(b[order.key]), 'ja', {numeric: true}) * (order.direction === 'desc' ? -1 : 1));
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
