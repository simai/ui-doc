// Die Website beantwortet Suchanfragen. provider ist eine asynchrone Funktion.
// Eine feste Liste und eine kurze Wartezeit simulieren den Server.
const PEOPLE = [
  ['Anna Peters', 'Design'], ['Andreas Köhler', 'Entwicklung'], ['Annika Berger', 'Marketing'],
  ['Anton Seidel', 'Support'], ['Angelina Moritz', 'Vertrieb'], ['Anatol Franke', 'Finanzen'],
  ['Boris Johannsen', 'Entwicklung'], ['Vera Sommer', 'Support'], ['Georg Ott', 'Vertrieb'],
  ['Diana Kurz', 'Design'], ['Helena Neumann', 'Marketing'], ['Johanna Lehmann', 'Finanzen'],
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
  if (text === 'fehler') throw new Error('Der Server hat nicht geantwortet');
  if (text === 'offline') return {status: 'unavailable'};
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
  // Wer einlädt, erscheint nicht in der eigenen Auswahlliste.
  lookup.exclude = [ME];
  lookup.provider = async (query, options) => {
    docara.example.log('provider', {query, cursor: options.cursor ?? null, limit: options.limit});
    return provider(query, options);
  };
  lookup.addEventListener('change', (event) => docara.example.log('change', {action: event.detail.action, value: event.detail.value}));
};

initialize();
