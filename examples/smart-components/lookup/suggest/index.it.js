// Per una query vuota l’host restituisce le scelte recenti dell’utente; per una
// query non vuota cerca fra i dipendenti, con un ritardo che simula quello del server.
const PEOPLE = [
  {value: 'u1', label: 'Anna Bianchi', caption: 'Design', avatar: {initials: 'AB'}},
  {value: 'u2', label: 'Luca Conti', caption: 'Sviluppo', avatar: {initials: 'LC'}},
  {value: 'u3', label: 'Vera Serra', caption: 'Assistenza', avatar: {initials: 'VS'}},
  {value: 'u4', label: 'Marco Riva', caption: 'Vendite', avatar: {initials: 'MR'}},
  {value: 'u5', label: 'Daria Kuznetsov', caption: 'Contabilità', avatar: {initials: 'DK'}},
];
const RECENT = ['u3', 'u1'];

const initializeSuggestExample = async () => {
  await customElements.whenDefined('sf-input-lookup');
  const field = document.getElementById('lookup-suggest');
  if (!field || field.dataset.exampleReady === 'true') return;
  field.dataset.exampleReady = 'true';
  field.provider = (query, {signal}) => new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      const text = query.trim().toLowerCase();
      resolve({items: text
        ? PEOPLE.filter((person) => person.label.toLowerCase().includes(text))
        : RECENT.map((id) => PEOPLE.find((person) => person.value === id))});
    }, 300);
    signal?.addEventListener('abort', () => { clearTimeout(timer); reject(new DOMException('aborted', 'AbortError')); });
  });
};

initializeSuggestExample();
