(async () => {
  await Promise.all(['sf-list', 'sf-progress-bar', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const TASKS = [
    {id: 'theme', text: 'Scegli un design', time: '1 minuto'},
    {id: 'logo', text: 'Aggiungi un logo', time: '2 minuti'},
    {id: 'page', text: 'Crea la prima pagina', time: '5 minuti'},
    {id: 'domain', text: 'Connetti un dominio', time: '5 minuti'},
    {id: 'team', text: 'Invitare i compagni di squadra', time: '1 minuto'},
  ];
  const card = document.querySelector('#start-card');
  const list = document.querySelector('#start-list');
  const bar = document.querySelector('#start-bar');
  const count = document.querySelector('#start-count');
  const lead = document.querySelector('#start-lead');
  const hiddenNote = document.querySelector('#start-hidden');
  const live = document.querySelector('#start-live');
  let done = new Set();

  // Segna le attività completate con icona ed etichetta. La riga non richiede uno stato separato.
  const row = (task) => (done.has(task.id)
    ? {id: task.id, text: task.text, supporting: 'Fatto', icon: 'check_circle'}
    : {id: task.id, text: task.text, supporting: task.time, icon: 'radio_button_unchecked'});
  const draw = () => {
    const n = done.size;
    const all = n === TASKS.length;
    list.setItems({items: TASKS.map(row), options: {hasMore: false}});
    bar.setAttribute('value', String(Math.round((n / TASKS.length) * 100)));
    bar.setAttribute('value-text', `${n} di ${TASKS.length} compiti`);
    if (all) bar.setAttribute('status', 'success'); else bar.removeAttribute('status');
    count.textContent = `${n} di ${TASKS.length}`;
    lead.textContent = all ? 'Tutto pronto: il sito è online. Al prossimo accesso questo elenco non sarà più visibile.' : 'Completa queste cinque attività per far funzionare il tuo sito. Scegli qualsiasi ordine.';
    card.hidden = false;
    hiddenNote.hidden = true;
  };
  const show = (state) => {
    done = new Set(state === 'none' ? [] : state === 'all' ? TASKS.map((task) => task.id) : ['theme', 'logo', 'page']);
    draw();
  };

  // Nel prodotto la riga apre l’attività e il server la segna come completata al termine. Nell’esempio
  // la selezione completa subito l’attività.
  list.addEventListener('sf-list-open', (event) => {
    const task = TASKS.find((item) => item.id === event.detail?.id);
    if (!task || done.has(task.id)) return;
    done.add(task.id);
    draw();
    live.textContent = done.size === TASKS.length ? 'Tutto insieme — Il tuo sito è live' : `Fatto a: ${task.text}. ${done.size} di ${TASKS.length}`;
  });
  document.querySelector('#start-hide').addEventListener('click', () => {
    card.hidden = true;
    hiddenNote.hidden = false;
    hiddenNote.focus();
    live.textContent = 'Lista di controllo nascosta';
  });
  document.querySelector('#start-state').addEventListener('sf-button-group-change', (event) => show(event.detail?.value ?? 'some'));
  show('some');
})();
