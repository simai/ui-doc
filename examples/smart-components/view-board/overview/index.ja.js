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
const LAYOUT = 'board';
// ボードの設定は、次の要素で示されます：順序の状態によるレーン、カード上の2つのフィールド、レーン頭における個数と合計、1レーンあたり4枚のカード。
const OPTIONS = {lane_field: 'status', lanes: {order: STATUS.map((lane) => lane.value)}, empty_lanes: 'show',
  card_fields: ['client', 'amount'], totals: ['count', {sum: 'amount'}], per_lane: 4};
// レーンウィンドウ：各レーンの最初のカード、合計、および合計の合計。 「もっと見る」のカーソル（レーン.laneのクエリで、1つのレーンを表示）。
const answer = (found, window) => {
  const per = OPTIONS.per_lane; // the application's own lane size
  const lanes = STATUS.filter((lane) => !window.lane || lane.value === window.lane).map((lane) => {
    const all = found.filter((one) => one.status === lane.value);
    const from = window.lane ? Number(window.cursor ?? 0) : 0;
    const sum = all.reduce((total, one) => total + Number(one.amount), 0);
    return {value: lane.value, total: all.length, totals: {amount: {JPY: sum.toFixed(2)}},
      records: all.slice(from, from + per), cursor: from + per < all.length ? String(from + per) : null};
  });
  return {records: [], lanes};
};
// レーン（走行帯）の変更です。注文を送信できません。支払いが完了していないため、カードが返されます。理由が通知されます。
const move = ({record_id: id, value}) => {
  const order = ORDERS.find((one) => one.id === String(id));
  const log = document.querySelector('[data-view-log]');
  if (value === 'sent' && order.status !== 'paid') {
    log.textContent = `${order.title} 返済は必要ありません:まず支払いが必要です。`;
    return {answer: 'refused', reason: 'not-paid', message: '支払い注文のみ送付できます。'};
  }
  order.status = value;
  order.revision = String(Number(order.revision) + 1);
  log.textContent = `${order.title}: 「${STATUS.find((lane) => lane.value === value).label}」, アプリは保存`;
  return {answer: 'applied', data: {records: [order]}};
};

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
        echo: {filters: {}, search: query.search ?? '', sort: query.sort ?? [], page: query.page ?? 1, per_page: query.per_page ?? 20},
        ...answer(found, query.window ?? {}),
      }};
    },
  };
  view.setHostPort(host);
};

initializeExample();
