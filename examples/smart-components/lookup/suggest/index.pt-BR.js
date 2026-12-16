// Com a busca vazia, a aplicação retorna as seleções recentes. Se houver texto, busca na lista de funcionários. Uma pausa simula o tempo de resposta do servidor.
const PEOPLE = [
  {value: 'u1', label: 'Anna Petrova', caption: 'Design', avatar: {initials: 'AP'}},
  {value: 'u2', label: 'Boris Ivanov', caption: 'Desenvolvimento', avatar: {initials: 'BI'}},
  {value: 'u3', label: 'Vera Smirnova', caption: 'Suporte', avatar: {initials: 'VS'}},
  {value: 'u4', label: 'Gleb Orlov', caption: 'Vendas', avatar: {initials: 'GO'}},
  {value: 'u5', label: 'Daria Kuznetsova', caption: 'Contabilidade', avatar: {initials: 'ED'}},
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
