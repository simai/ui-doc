// 検索はサイト側が非同期の provider 関数で処理します。この例では固定の一覧をサーバーの代わりに使い、通信に相当する待ち時間を設けます。
const PEOPLE = [
  ['田中 花', 'デザイン'], ['田村 健', '開発'], ['山田 葵', 'マーケティング'],
  ['田口 陽介', 'サポート'], ['田島 由紀', '販売'], ['田原 翔', '財務'],
  ['森 健一', '開発'], ['清水 彩', 'サポート'], ['林 翔太', '販売'],
  ['藤田 綾', 'デザイン'], ['吉田 真理', 'マーケティング'], ['石田 美咲', '財務'],
].map(([label, caption], index) => ({
  value: `u${index + 1}`,
  label,
  caption,
  avatar: {initials: label.split(' ').map((part) => part[0]).join('')},
}));
const ME = 'u1';

const wait = (ms, signal) => new Promise((resolve, reject) => {
  const timer = setTimeout(resolve, ms);
  signal?.addEventListener('abort', () => {
    clearTimeout(timer);
    reject(signal.reason);
  }, {once: true});
});

const provider = async (query, {cursor, limit, signal}) => {
  await wait(600, signal);
  const text = query.trim().toLowerCase();
  if (text === 'エラー') throw new Error('サーバーから応答がありません');
  if (text === 'オフライン') return {status: 'unavailable'};
  const found = PEOPLE.filter((person) => `${person.label} ${person.caption}`.toLowerCase().includes(text));
  const start = Number(cursor ?? 0);
  const items = found.slice(start, start + limit);
  return {items, nextCursor: start + limit < found.length ? String(start + limit) : undefined};
};

const initialize = async () => {
  await customElements.whenDefined('sf-input-lookup');
  const lookup = document.querySelector('sf-input-lookup[name="invitees"]');
  if (!lookup || lookup.dataset.exampleReady === 'true') return;
  lookup.dataset.exampleReady = 'true';
  // 自分自身は招待候補から除外します。
  lookup.exclude = [ME];
  lookup.provider = async (query, options) => {
    docara.example.log('provider', {query, cursor: options.cursor ?? null, limit: options.limit});
    return provider(query, options);
  };
  lookup.addEventListener('change', (event) => docara.example.log('change', {action: event.detail.action, value: event.detail.value}));
};

initialize();
