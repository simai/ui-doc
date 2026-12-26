// O site responde à busca com a função assíncrona provider. Neste exemplo, uma lista fixa simula o servidor e um atraso simula o tempo de resposta.
const PEOPLE = [
  ['Anna Petrova', 'Design'], ['Andrei Kovalev', 'Desenvolvimento'], ['Anastasia Belova', 'Marketing'],
  ['Anton Zaitsev', 'Suporte'], ['Angelina Morozova', 'Vendas'], ['Anatoly Fedorov', 'Finanças'],
  ['Boris Ivanov', 'Desenvolvimento'], ['Vera Smirnova', 'Suporte'], ['Gleb Orlov', 'Vendas'],
  ['Diana Kuznetsova', 'Design'], ['Elena Novikova', 'Marketing'], ['Janna Lebedeva', 'Finanças'],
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
  if (text === 'falha') throw new Error('O servidor não respondeu');
  if (text === 'sem rede') return {status: 'unavailable'};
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
  // A lista de sugestões exclui a própria pessoa que faz o convite.
  lookup.exclude = [ME];
  lookup.provider = async (query, options) => {
    docara.example.log('provider', {query, cursor: options.cursor ?? null, limit: options.limit});
    return provider(query, options);
  };
  lookup.addEventListener('change', (event) => docara.example.log('change', {action: event.detail.action, value: event.detail.value}));
};

initialize();
