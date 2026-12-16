// La fonction asynchrone provider répond aux recherches. Une liste locale et un délai simulent ici le serveur.
const PEOPLE = [
  ['Anna Petrova', 'Design'], ['Andreï Kovalev', 'Développement'], ['Anastasia Belova', 'Marketing'],
  ['Anton Zaïtsev', 'Assistance'], ['Angelina Morozova', 'Ventes'], ['Anatoli Fiodorov', 'Finances'],
  ['Boris Ivanov', 'Développement'], ['Vera Smirnova', 'Assistance'], ['Gleb Orlov', 'Ventes'],
  ['Diana Kouznetsova', 'Design'], ['Elena Novikova', 'Marketing'], ['Jeanne Lebedeva', 'Finances'],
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
  if (text === 'panne') throw new Error('Le serveur n’a pas répondu');
  if (text === 'hors ligne') return {status: 'unavailable'};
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
  // La personne qui lance l’invitation est exclue des résultats.
  lookup.exclude = [ME];
  lookup.provider = async (query, options) => {
    docara.example.log('provider', {query, cursor: options.cursor ?? null, limit: options.limit});
    return provider(query, options);
  };
  lookup.addEventListener('change', (event) => docara.example.log('change', {action: event.detail.action, value: event.detail.value}));
};

initialize();
