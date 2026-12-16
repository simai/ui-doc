(async () => {
  await Promise.all(['sf-list', 'sf-progress-bar', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const TASKS = [
    {id: 'theme', text: 'Design auswählen', time: '1 Minute'},
    {id: 'logo', text: 'Logo hinzufügen', time: '2 Minuten'},
    {id: 'page', text: 'Erste Seite erstellen', time: '5 Minuten'},
    {id: 'domain', text: 'Domain verbinden', time: '5 Minuten'},
    {id: 'team', text: 'Kollegen einladen', time: '1 Minute'},
  ];
  const card = document.querySelector('#start-card');
  const list = document.querySelector('#start-list');
  const bar = document.querySelector('#start-bar');
  const count = document.querySelector('#start-count');
  const lead = document.querySelector('#start-lead');
  const hiddenNote = document.querySelector('#start-hidden');
  const live = document.querySelector('#start-live');
  let done = new Set();

  // Ein Symbol und ein Text kennzeichnen erledigte Aufgaben. Ein neuer Zeilenzustand ist unnötig.
  const row = (task) => (done.has(task.id)
    ? {id: task.id, text: task.text, supporting: 'Erledigt', icon: 'check_circle'}
    : {id: task.id, text: task.text, supporting: task.time, icon: 'radio_button_unchecked'});
  const draw = () => {
    const n = done.size;
    const all = n === TASKS.length;
    list.setItems({items: TASKS.map(row), options: {hasMore: false}});
    bar.setAttribute('value', String(Math.round((n / TASKS.length) * 100)));
    bar.setAttribute('value-text', `${n} von ${TASKS.length} Aufgaben`);
    if (all) bar.setAttribute('status', 'success'); else bar.removeAttribute('status');
    count.textContent = `${n} von ${TASKS.length}`;
    lead.textContent = all ? 'Alles erledigt. Ihre Website ist einsatzbereit. Beim nächsten Aufruf wird die Liste ausgeblendet.' : 'Ihre Website ist nach diesen fünf Aufgaben einsatzbereit. Die Reihenfolge ist frei.';
    card.hidden = false;
    hiddenNote.hidden = true;
  };
  const show = (state) => {
    done = new Set(state === 'none' ? [] : state === 'all' ? TASKS.map((task) => task.id) : ['theme', 'logo', 'page']);
    draw();
  };

  // Im Produkt öffnet die Zeile die Aufgabe. Der Server markiert sie erst nach Abschluss. Im Beispiel erfolgt die Markierung beim Anklicken.
  list.addEventListener('sf-list-open', (event) => {
    const task = TASKS.find((item) => item.id === event.detail?.id);
    if (!task || done.has(task.id)) return;
    done.add(task.id);
    draw();
    live.textContent = done.size === TASKS.length ? 'Alles erledigt. Ihre Website ist einsatzbereit' : `Erledigt: ${task.text}. ${done.size} von ${TASKS.length}`;
  });
  document.querySelector('#start-hide').addEventListener('click', () => {
    card.hidden = true;
    hiddenNote.hidden = false;
    hiddenNote.focus();
    live.textContent = 'Liste ausgeblendet';
  });
  document.querySelector('#start-state').addEventListener('sf-button-group-change', (event) => show(event.detail?.value ?? 'some'));
  show('some');
})();
