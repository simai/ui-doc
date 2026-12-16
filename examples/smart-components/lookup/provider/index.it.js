// Il provider è una funzione asincrona. In questo esempio un elenco fisso
// simula il server, con una pausa che riproduce la latenza della rete.
const PEOPLE = [
  ['Anna Bianchi', 'Design'], ['Andrea Costa', 'Sviluppo'], ['Anna Villa', 'Marketing'],
  ['Antonio Sala', 'Assistenza'], ['Angela Neri', 'Vendite'], ['Anita Galli', 'Finanza'],
  ['Luca Bianchi', 'Sviluppo'], ['Vera Serra', 'Assistenza'], ['Marco Riva', 'Vendite'],
  ['Diana Fontana', 'Design'], ['Elena Romano', 'Marketing'], ['Giovanna Ferri', 'Finanza'],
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
  if (text === 'errore') throw new Error('Il server non ha risposto');
  if (text === 'senza rete') return {status: 'unavailable'};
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
  // Esclude dai risultati la persona che invia l’invito.
  lookup.exclude = [ME];
  lookup.provider = async (query, options) => {
    docara.example.log('provider', {query, cursor: options.cursor ?? null, limit: options.limit});
    return provider(query, options);
  };
  lookup.addEventListener('change', (event) => docara.example.log('change', {action: event.detail.action, value: event.detail.value}));
};

initialize();
