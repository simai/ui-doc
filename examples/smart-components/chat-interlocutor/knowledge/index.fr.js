// Les assistants personnels apparaissent en premier. Ceux des bases de connaissances ont leur propre rubrique.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-interlocutor');
  const picker = document.querySelector('#chat-interlocutor-knowledge');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  picker.options = [
    {id: 'personal', title: 'Mon assistant'},
    {id: 'sales', title: 'Assistant commercial'},
    {id: 'shop', title: 'Assistance de la boutique', kind: 'knowledge'},
    {id: 'hr', title: 'Règlement du personnel', kind: 'knowledge'},
  ];
  picker.addEventListener('sf-chat-interlocutor-select', (event) => { picker.value = event.detail.id; });
};

initialize();
