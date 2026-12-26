// يجيب الموقع على البحث: الموفر هو وظيفة غير متزامنة. هنا قائمة ثابتة تقف في الخادم ، مع وقفة مثل طلب الشبكة.
const PEOPLE = [
  ['ليلى صالح', 'التصميم'], ['أندريه كوفاليف', 'التطوير'], ['أناستاسيا بيلوفا', 'التسويق'],
  ['أنطون زايتسيف', 'الدعم'], ['أنجلينا موروزوفا', 'المبيعات'], ['أناتولي فيدوروف', 'المالية'],
  ['باسل إبراهيم', 'التطوير'], ['هدى سمير', 'الدعم'], ['غيث عثمان', 'المبيعات'],
  ['ديانا كوزنيتسوفا', 'التصميم'], ['إيلينا نوفيكوفا', 'التسويق'], ['زانا ليبيديفا', 'المالية'],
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
  if (text === 'فشل') throw new Error('لا استجابة من الخادم');
  if (text === 'غير متصل') return {status: 'unavailable'};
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
  // الشخص الذي يدعو لا يقدم لنفسه.
  lookup.exclude = [ME];
  lookup.provider = async (query, options) => {
    docara.example.log('provider', {query, cursor: options.cursor ?? null, limit: options.limit});
    return provider(query, options);
  };
  lookup.addEventListener('change', (event) => docara.example.log('change', {action: event.detail.action, value: event.detail.value}));
};

initialize();
