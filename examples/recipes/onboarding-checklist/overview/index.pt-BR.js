(async () => {
  await Promise.all(['sf-list', 'sf-progress-bar', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const TASKS = [
    {id: 'theme', text: 'Escolher um design', time: '1 minuto'},
    {id: 'logo', text: 'Adicionar um logotipo', time: '2 minutos'},
    {id: 'page', text: 'Criar a primeira página', time: '5 minutos'},
    {id: 'domain', text: 'Conectar um domínio', time: '5 minutos'},
    {id: 'team', text: 'Convide colegas de equipe', time: '1 minuto'},
  ];
  const card = document.querySelector('#start-card');
  const list = document.querySelector('#start-list');
  const bar = document.querySelector('#start-bar');
  const count = document.querySelector('#start-count');
  const lead = document.querySelector('#start-lead');
  const hiddenNote = document.querySelector('#start-hidden');
  const live = document.querySelector('#start-live');
  let done = new Set();

  // Marcar tarefas concluídas com um ícone e uma etiqueta. A linha não tem estado separado.
  const row = (task) => (done.has(task.id)
    ? {id: task.id, text: task.text, supporting: 'Concluído', icon: 'check_circle'}
    : {id: task.id, text: task.text, supporting: task.time, icon: 'radio_button_unchecked'});
  const draw = () => {
    const n = done.size;
    const all = n === TASKS.length;
    list.setItems({items: TASKS.map(row), options: {hasMore: false}});
    bar.setAttribute('value', String(Math.round((n / TASKS.length) * 100)));
    bar.setAttribute('value-text', `${n} de ${TASKS.length} tarefas`);
    if (all) bar.setAttribute('status', 'success'); else bar.removeAttribute('status');
    count.textContent = `${n} de ${TASKS.length}`;
    lead.textContent = all ? 'Tudo definido — Este checklist não aparecerá na próxima vez que você entrar.' : 'Complete estas cinco tarefas para fazer o seu site funcionar. Escolha qualquer ordem.';
    card.hidden = false;
    hiddenNote.hidden = true;
  };
  const show = (state) => {
    done = new Set(state === 'none' ? [] : state === 'all' ? TASKS.map((task) => task.id) : ['theme', 'logo', 'page']);
    draw();
  };

  // No produto, selecionar uma linha abre sua tarefa e o servidor a marca completa quando termina. Neste exemplo, selecionar a linha completa imediatamente.
  list.addEventListener('sf-list-open', (event) => {
    const task = TASKS.find((item) => item.id === event.detail?.id);
    if (!task || done.has(task.id)) return;
    done.add(task.id);
    draw();
    live.textContent = done.size === TASKS.length ? 'Tudo definido — seu site está ao vivo' : `Feito: ${task.text}. ${done.size} de ${TASKS.length}`;
  });
  document.querySelector('#start-hide').addEventListener('click', () => {
    card.hidden = true;
    hiddenNote.hidden = false;
    hiddenNote.focus();
    live.textContent = 'Lista de verificação oculta';
  });
  document.querySelector('#start-state').addEventListener('sf-button-group-change', (event) => show(event.detail?.value ?? 'some'));
  show('some');
})();
