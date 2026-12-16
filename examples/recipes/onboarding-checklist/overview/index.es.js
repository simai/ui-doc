(async () => {
  await Promise.all(['sf-list', 'sf-progress-bar', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const TASKS = [
    {id: 'theme', text: 'Elegir el diseño', time: '1 minuto'},
    {id: 'logo', text: 'Añadir el logotipo', time: '2 minutos'},
    {id: 'page', text: 'Crear la primera página', time: '5 minutos'},
    {id: 'domain', text: 'Conectar el dominio', time: '5 minutos'},
    {id: 'team', text: 'Invitar al equipo', time: '1 minuto'},
  ];
  const card = document.querySelector('#start-card');
  const list = document.querySelector('#start-list');
  const bar = document.querySelector('#start-bar');
  const count = document.querySelector('#start-count');
  const lead = document.querySelector('#start-lead');
  const hiddenNote = document.querySelector('#start-hidden');
  const live = document.querySelector('#start-live');
  let done = new Set();

  // El icono y el texto de la fila identifican la tarea completada sin un estado adicional.
  const row = (task) => (done.has(task.id)
    ? {id: task.id, text: task.text, supporting: 'Listo', icon: 'check_circle'}
    : {id: task.id, text: task.text, supporting: task.time, icon: 'radio_button_unchecked'});
  const draw = () => {
    const n = done.size;
    const all = n === TASKS.length;
    list.setItems({items: TASKS.map(row), options: {hasMore: false}});
    bar.setAttribute('value', String(Math.round((n / TASKS.length) * 100)));
    bar.setAttribute('value-text', `${n} de ${TASKS.length} tareas`);
    if (all) bar.setAttribute('status', 'success'); else bar.removeAttribute('status');
    count.textContent = `${n} de ${TASKS.length}`;
    lead.textContent = all ? 'Todo listo. El sitio está en funcionamiento. La lista se ocultará en la siguiente visita.' : 'Completa estas cinco tareas para poner en marcha el sitio. Puedes hacerlas en cualquier orden.';
    card.hidden = false;
    hiddenNote.hidden = true;
  };
  const show = (state) => {
    done = new Set(state === 'none' ? [] : state === 'all' ? TASKS.map((task) => task.id) : ['theme', 'logo', 'page']);
    draw();
  };

  // En el producto, la fila abre la tarea y el servidor la marca al terminar. En este ejemplo, pulsarla basta para marcarla.
  list.addEventListener('sf-list-open', (event) => {
    const task = TASKS.find((item) => item.id === event.detail?.id);
    if (!task || done.has(task.id)) return;
    done.add(task.id);
    draw();
    live.textContent = done.size === TASKS.length ? 'Todo listo. El sitio está en funcionamiento' : `Listo: ${task.text}. ${done.size} de ${TASKS.length}`;
  });
  document.querySelector('#start-hide').addEventListener('click', () => {
    card.hidden = true;
    hiddenNote.hidden = false;
    hiddenNote.focus();
    live.textContent = 'Lista oculta';
  });
  document.querySelector('#start-state').addEventListener('sf-button-group-change', (event) => show(event.detail?.value ?? 'some'));
  show('some');
})();
