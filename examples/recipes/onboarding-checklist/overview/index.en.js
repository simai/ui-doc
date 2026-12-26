(async () => {
  await Promise.all(['sf-list', 'sf-progress-bar', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const TASKS = [
    {id: 'theme', text: 'Choose a design', time: '1 minute'},
    {id: 'logo', text: 'Add a logo', time: '2 minutes'},
    {id: 'page', text: 'Create the first page', time: '5 minutes'},
    {id: 'domain', text: 'Connect a domain', time: '5 minutes'},
    {id: 'team', text: 'Invite teammates', time: '1 minute'},
  ];
  const card = document.querySelector('#start-card');
  const list = document.querySelector('#start-list');
  const bar = document.querySelector('#start-bar');
  const count = document.querySelector('#start-count');
  const lead = document.querySelector('#start-lead');
  const hiddenNote = document.querySelector('#start-hidden');
  const live = document.querySelector('#start-live');
  let done = new Set();

  // Mark completed tasks with an icon and a label. The row has no separate state.
  const row = (task) => (done.has(task.id)
    ? {id: task.id, text: task.text, supporting: 'Done', icon: 'check_circle'}
    : {id: task.id, text: task.text, supporting: task.time, icon: 'radio_button_unchecked'});
  const draw = () => {
    const n = done.size;
    const all = n === TASKS.length;
    list.setItems({items: TASKS.map(row), options: {hasMore: false}});
    bar.setAttribute('value', String(Math.round((n / TASKS.length) * 100)));
    bar.setAttribute('value-text', `${n} of ${TASKS.length} tasks`);
    if (all) bar.setAttribute('status', 'success'); else bar.removeAttribute('status');
    count.textContent = `${n} of ${TASKS.length}`;
    lead.textContent = all ? 'All set — your site is live. This checklist won’t appear the next time you sign in.' : 'Complete these five tasks to get your site running. Choose any order.';
    card.hidden = false;
    hiddenNote.hidden = true;
  };
  const show = (state) => {
    done = new Set(state === 'none' ? [] : state === 'all' ? TASKS.map((task) => task.id) : ['theme', 'logo', 'page']);
    draw();
  };

  // In the product, selecting a row opens its task and the server marks it complete when done. In this example, selecting the row completes it immediately.
  list.addEventListener('sf-list-open', (event) => {
    const task = TASKS.find((item) => item.id === event.detail?.id);
    if (!task || done.has(task.id)) return;
    done.add(task.id);
    draw();
    live.textContent = done.size === TASKS.length ? 'All set — your site is live' : `Done: ${task.text}. ${done.size} of ${TASKS.length}`;
  });
  document.querySelector('#start-hide').addEventListener('click', () => {
    card.hidden = true;
    hiddenNote.hidden = false;
    hiddenNote.focus();
    live.textContent = 'Checklist hidden';
  });
  document.querySelector('#start-state').addEventListener('sf-button-group-change', (event) => show(event.detail?.value ?? 'some'));
  show('some');
})();
