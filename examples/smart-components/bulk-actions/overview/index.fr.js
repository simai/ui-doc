const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['bulk-actions', 'checkbox']);
  const bar = document.querySelector('#bulk-bar');
  const list = document.querySelector('#bulk-orders');
  let archived = [];

  bar.actions = [
    {id: 'paid', text: 'Marquer comme payées', icon: 'payments', 'done-text': 'Commandes marquées comme payées'},
    {id: 'export', text: 'Export', icon: 'download', 'done-text': 'Éléments exportés'},
    {id: 'archive', text: 'Archiver', icon: 'archive', undo: true},
    {id: 'delete', text: 'Supprimer', icon: 'delete', status: 'danger', 'done-text': 'Éléments supprimés'},
  ];

  // La liste gère la sélection et met à jour count à chaque changement.
  const boxes = () => [...list.querySelectorAll('sf-checkbox')];
  const selected = () => boxes().filter((box) => box.checked);
  const update = () => {
    bar.count = selected().length;
    bar.pageCount = boxes().length;
  };
  list.addEventListener('change', update);

  // La barre émet la demande et sollicite une confirmation pour une action à risque. La liste exécute l’action.
  bar.addEventListener('sf-bulk-actions-action', (event) => {
    const {id} = event.detail;
    const rows = selected().map((box) => box.closest('li'));
    if (id === 'archive') archived = rows;
    if (id === 'archive' || id === 'delete') rows.forEach((row) => row.remove());
    else selected().forEach((box) => { box.checked = false; });
    bar.result({id, ok: rows.length, failed: []});
    update();
  });

  // Pour une action réversible, « Annuler » dans la notification demande à la liste de rétablir les lignes.
  bar.addEventListener('sf-bulk-actions-undo', () => {
    archived.forEach((row) => { row.querySelector('sf-checkbox').checked = false; });
    const order = (row) => Number(row.querySelector('sf-checkbox').dataset.id);
    list.append(...[...list.children, ...archived].sort((a, b) => order(a) - order(b)));
    archived = [];
    update();
  });

  // La croix et la touche Échap effacent la sélection de la liste.
  bar.addEventListener('sf-bulk-actions-clear', () => {
    boxes().forEach((box) => { box.checked = false; });
    update();
  });
};

start();
