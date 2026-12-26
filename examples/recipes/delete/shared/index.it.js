// Per un file condiviso chiedi conferma nella riga, perché anche altre persone perderanno l’accesso.
// Il cestino trasforma la riga nella domanda. «Elimina» è il pulsante rosso, «Annulla» ripristina la
// riga e il focus sul cestino. «Ripristina file» riporta l’esempio allo stato iniziale dopo
// un’eliminazione.
const initialize = async () => {
  // sf-confirm viene creato su richiesta. Il caricatore lo registra quando compare.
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
    confirm.setAttribute('question', `Eliminazione «${row.dataset.name}«? Tutti i membri del progetto perderanno l’accesso a questo file.`);
    confirm.setAttribute('confirm-id', row.dataset.file);
    confirm.setAttribute('accept-text', 'Elimina');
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
