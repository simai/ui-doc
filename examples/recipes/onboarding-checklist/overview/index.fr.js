(async () => {
  await Promise.all(['sf-list', 'sf-progress-bar', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const TASKS = [
    {id: 'theme', text: 'Choisir un format.', time: '1 une minute'},
    {id: 'logo', text: 'Ajouter le logo.', time: '2 minutes'},
    {id: 'page', text: 'Créer la première page.', time: '5 minutes'},
    {id: 'domain', text: 'Connecter le domaine', time: '5 minutes'},
    {id: 'team', text: 'Inviter ses collègues.', time: '1 une minute'},
  ];
  const card = document.querySelector('#start-card');
  const list = document.querySelector('#start-list');
  const bar = document.querySelector('#start-bar');
  const count = document.querySelector('#start-count');
  const lead = document.querySelector('#start-lead');
  const hiddenNote = document.querySelector('#start-hidden');
  const live = document.querySelector('#start-live');
  let done = new Set();

  // Marquer les tâches terminées avec une icône et une étiquette. La ligne n’a pas d’état séparé.
  const row = (task) => (done.has(task.id)
    ? {id: task.id, text: task.text, supporting: 'Terminé', icon: 'check_circle'}
    : {id: task.id, text: task.text, supporting: task.time, icon: 'radio_button_unchecked'});
  const draw = () => {
    const n = done.size;
    const all = n === TASKS.length;
    list.setItems({items: TASKS.map(row), options: {hasMore: false}});
    bar.setAttribute('value', String(Math.round((n / TASKS.length) * 100)));
    bar.setAttribute('value-text', `${n} Sortie de ${TASKS.length} Tâches`);
    if (all) bar.setAttribute('status', 'success'); else bar.removeAttribute('status');
    count.textContent = `${n} Sortie de ${TASKS.length}`;
    lead.textContent = all ? 'Tout est prêt — votre site est en direct. Cette liste de contrôle n’apparaîtra pas la prochaine fois que vous vous connecterez.' : 'Le site fonctionnera lorsque vous aurez accompli ces cinq tâches. L’ordre n’importe bien..';
    card.hidden = false;
    hiddenNote.hidden = true;
  };
  const show = (state) => {
    done = new Set(state === 'none' ? [] : state === 'all' ? TASKS.map((task) => task.id) : ['theme', 'logo', 'page']);
    draw();
  };

  // Dans le produit, sélectionner une ligne ouvre sa tâche et le serveur la marque quand elle est terminée. Dans cet exemple, sélectionner la ligne la remplit immédiatement.
  list.addEventListener('sf-list-open', (event) => {
    const task = TASKS.find((item) => item.id === event.detail?.id);
    if (!task || done.has(task.id)) return;
    done.add(task.id);
    draw();
    live.textContent = done.size === TASKS.length ? 'Tout est prêt — votre site est en direct' : `Terminé: ${task.text}. ${done.size} Sortie de ${TASKS.length}`;
  });
  document.querySelector('#start-hide').addEventListener('click', () => {
    card.hidden = true;
    hiddenNote.hidden = false;
    hiddenNote.focus();
    live.textContent = 'Liste de contrôle cachée';
  });
  document.querySelector('#start-state').addEventListener('sf-button-group-change', (event) => show(event.detail?.value ?? 'some'));
  show('some');
})();
