// Pour un fichier partagé, demandez confirmation sur sa ligne, car la suppression concerne aussi les autres utilisateurs. La corbeille fait apparaître la question. « Supprimer » est l’action rouge. « Annuler » restaure la ligne et ramène le focus sur la corbeille.
const initialize = async () => {
  // Le composant sf-confirm est créé à l’ouverture de la confirmation.
  const body = document.querySelector('#shared-files');
  const reset = document.querySelector('#shared-reset');
  if (!body || body.dataset.exampleReady === 'true') return;
  body.dataset.exampleReady = 'true';
  const rows = body.innerHTML;

  const ask = (row) => {
    const saved = row.innerHTML;
    const cell = document.createElement('td');
    cell.colSpan = 3;
    const confirm = document.createElement('sf-confirm');
    confirm.setAttribute('question', `Supprimer «${row.dataset.name}»? Le fichier disparaîtra de tous les participants au projet.`);
    confirm.setAttribute('confirm-id', row.dataset.file);
    confirm.setAttribute('accept-text', 'Supprimer');
    confirm.setAttribute('status', 'danger');
    confirm.setAttribute('size', '1/2');
    cell.append(confirm);
    row.replaceChildren(cell);
    confirm.addEventListener('sf-confirm-answer', (event) => {
      if (!event.detail.accepted) {
        row.innerHTML = saved;
        row.querySelector('sf-button-icon')?.focus();
        return;
      }
      setTimeout(() => {
        confirm.state = 'accepted';
        setTimeout(() => { row.remove(); reset.hidden = false; }, 1200);
      }, 600);
    });
  };

  body.addEventListener('click', (event) => {
    const row = event.target.closest('sf-button-icon')?.closest('tr[data-file]');
    if (row) ask(row);
  });
  reset.addEventListener('click', () => {
    body.innerHTML = rows;
    reset.hidden = true;
  });
};

initialize();
