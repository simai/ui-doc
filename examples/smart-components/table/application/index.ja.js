// アプリケーションを通じてホストポートで駆動されるデータ表示。この「アプリケーション」とは、レコードの配列を持つ数行のJavaScriptを指し、実際のページでは、raise()関数がサーバーに同じ意図を送信し、同じ形式で回答を返します。
const PROJECTS = [
  {id: 1, name: '顧客ポータル', owner: '青木 花', status: 'active', updated_at: '2026-10-01T09:00:00Z'},
  {id: 2, name: '商品カタログ', owner: 'イラ・オーロフ', status: 'paused', updated_at: '2026-09-21T14:30:00Z'},
  {id: 3, name: 'モバイルアプリ', owner: 'マリア・コトー', status: 'active', updated_at: '2026-10-12T11:15:00Z'},
  {id: 4, name: '内部ポータル', owner: '青木 花', status: 'done', updated_at: '2026-08-30T08:45:00Z'},
  {id: 5, name: 'メッセージセンター', owner: '鈴木 修', status: 'active', updated_at: '2026-10-14T16:20:00Z'},
  {id: 6, name: '付払い入り口', owner: 'イラ・オーロフ', status: 'paused', updated_at: '2026-09-02T10:05:00Z'},
  {id: 7, name: '個人事務所', owner: 'マリア・コトー', status: 'done', updated_at: '2026-07-18T13:00:00Z'},
];

const COLUMNS = [
  {key: 'name', label: 'プロジェクト', role: 'title', sortable: true},
  {key: 'owner', label: '担当者', sortable: true},
  {key: 'status', label: '状態', property_type: 'choice', options: [
    {value: 'active', label: '作業中です', color: 'primary'},
    {value: 'paused', label: '停止', color: 'warning'},
    {value: 'done', label: '完成', color: 'success'},
  ]},
  {key: 'updated_at', label: '変更', property_type: 'datetime', sortable: true},
];

// このアプリケーション自身のアクションIDのラベル; そのアプリケーションが提供するアクションは、依然としてそのレコードの `actions` に記録されています。
const ROW_ACTIONS = [{id: 'archive', label: 'アーカイブに移動', icon: 'archive'}];

const dateFormat = new Intl.DateTimeFormat('ja-JP', {dateStyle: 'medium', timeStyle: 'short'});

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
      rows = [...rows].sort((a, b) => String(a[order.key]).localeCompare(String(b[order.key]), 'ja')
        * (order.direction === 'desc' ? -1 : 1));
    }
    const start = (query.page - 1) * query.per_page;
    return {
      columns: COLUMNS,
      // レコードの値を、その列のキーの下に配置します。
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
      // 個人レベルの要素は常に送信され、その修正も伴います。また、列の設定を保存する機能が、これに対応しています。
      column_settings: {target: {kind: 'personal', revision: personal.revision}, layers: {personal}},
    };
  };

  const host = {
    version: '1.12.0',
    capabilities: ['row-actions', 'personal-column-settings'],
    async raise(intent, payload) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      if (intent === 'query.change') {
        if (scenario === 'refused') return {answer: 'refused', reason: 'forbidden', message: 'プロジェクトへのアクセスがない', sequence: payload.sequence};
        if (scenario === 'unavailable') return {answer: 'unavailable', reason: 'server-error', sequence: payload.sequence};
        return {answer: 'applied', sequence: payload.sequence, data: answerQuery(payload)};
      }
      if (intent === 'record.open') {
        log.textContent = `記録を開く ${payload.record_ids.join(', ')}: 移行はアプリケーション`;
        return {answer: 'applied'};
      }
      if (intent === 'record.mutate' && payload.action_id === 'archive') {
        const changed = records.filter((record) => payload.record_ids.map(String).includes(String(record.id)));
        changed.forEach((record) => {
          record.status = 'done';
          record.revision = String(Number(record.revision) + 1);
          record.updated_at = new Date().toISOString();
        });
        log.textContent = `アーカイブで: ${changed.map((record) => record.name).join(', ')}`;
        // 変更されたレコードのみ：この表示は、正確にこれらの行を書き換えます。
        return {answer: 'applied', data: {records: changed.map((record) => ({...record, actions: ['view']}))}};
      }
      if (intent === 'settings.save_personal') {
        if (String(payload.base_revision) !== personal.revision) return {answer: 'conflict', reason: 'stale-revision'};
        personal = {revision: String(Number(personal.revision) + 1), columns: payload.columnSettings ?? {}};
        return {answer: 'applied', data: {column_settings: {target: {kind: 'personal', revision: personal.revision}, layers: {personal}}}};
      }
      // このアプリケーションでは提供されていない機能です。
      return {answer: 'unavailable', reason: 'capability-not-provided'};
    },
    // セル内の日付は、このアプリケーションで入力されるものです。
    formatFieldValue(field, value) {
      if (field?.property_type !== 'datetime' && field?.type !== 'datetime') return undefined;
      return value ? dateFormat.format(new Date(value)) : '';
    },
  };

  view.setHostPort(host);
  // 選択された回答は `active` で表示され、 `aria-pressed` によって通知されます。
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
