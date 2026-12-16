// El host responde a una consulta vacía con las opciones recientes de la persona, y una mecanografiada con una búsqueda sobre el pentagrama, después de una pausa como la de un servidor.
const PEOPLE = [
  {value: 'u1', label: 'Ana Pérez', caption: 'Diseño', avatar: {initials: 'AP'}},
  {value: 'u2', label: 'Bruno Ibáñez', caption: 'Desarrollo', avatar: {initials: 'BI'}},
  {value: 'u3', label: 'Vera Salas', caption: 'Soporte', avatar: {initials: 'VS'}},
  {value: 'u4', label: 'Gabriel Ortega', caption: 'Ventas', avatar: {initials: 'GO'}},
  {value: 'u5', label: 'Darya Kuznetsova', caption: 'Contabilidad', avatar: {initials: 'DK'}},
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
