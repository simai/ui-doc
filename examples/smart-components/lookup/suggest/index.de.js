// Bei leerer Anfrage antwortet der Host mit den letzten Auswahlen,
// sonst mit einer Mitarbeitersuche. Eine kurze Wartezeit simuliert den Server.
const PEOPLE = [
  {value: 'u1', label: 'Anna Peters', caption: 'Design', avatar: {initials: 'AP'}},
  {value: 'u2', label: 'Boris Johannsen', caption: 'Entwicklung', avatar: {initials: 'BJ'}},
  {value: 'u3', label: 'Vera Sommer', caption: 'Support', avatar: {initials: 'VS'}},
  {value: 'u4', label: 'Georg Ott', caption: 'Vertrieb', avatar: {initials: 'GO'}},
  {value: 'u5', label: 'Daria König', caption: 'Buchhaltung', avatar: {initials: 'DK'}},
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
