// Gli assistenti personali appaiono per primi. Quelli della base di conoscenze hanno una sezione dedicata.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-interlocutor');
  const picker = document.querySelector('#chat-interlocutor-knowledge');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  picker.options = [
    {id: 'personal', title: 'Il mio assistente'},
    {id: 'sales', title: 'Assistente commerciale'},
    {id: 'shop', title: 'Assistenza del negozio', kind: 'knowledge'},
    {id: 'hr', title: 'Regolamento del personale', kind: 'knowledge'},
  ];
  picker.addEventListener('sf-chat-interlocutor-select', (event) => { picker.value = event.detail.id; });
};

initialize();
