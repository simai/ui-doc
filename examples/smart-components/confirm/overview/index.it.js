// Il cestino sostituisce la riga con la domanda. «Elimina» attende la risposta del server, mostra l’esito e rimuove la riga. «Annulla» ripristina la riga e «Ripristina i file» riavvia l’esempio.
const initialize = () => {
  const body = document.querySelector('#confirm-files');
  const reset = document.querySelector('#confirm-files-reset');
  const prompt = document.querySelector('#confirm-files-prompt');
  if (!body || !prompt || body.dataset.exampleReady === 'true') return;
  body.dataset.exampleReady = 'true';
  const rows = body.innerHTML;

  const ask = (row) => {
    const saved = row.innerHTML;
    const cell = document.createElement('td');
    cell.colSpan = 3;
    const confirm = prompt.content.firstElementChild.cloneNode(true);
    confirm.setAttribute('question', `Eliminare il file «${row.dataset.name}»? Non sarà più disponibile per nessun partecipante.`);
    confirm.setAttribute('confirm-id', row.dataset.file);
    cell.append(confirm);
    row.replaceChildren(cell);
    confirm.addEventListener('sf-confirm-answer', (event) => {
      docara.example.log('sf-confirm-answer', event.detail);
      if (!event.detail.accepted) {
        confirm.state = 'declined';
        setTimeout(() => {
          row.innerHTML = saved;
          row.querySelector('sf-button-icon')?.focus();
        }, 1200);
        return;
      }
      // La pagina elimina il file mentre il componente attende l’esito.
      setTimeout(() => {
        confirm.state = 'accepted';
        docara.example.log('state', 'accepted');
        setTimeout(() => row.remove(), 1500);
      }, 1200);
    });
  };

  body.addEventListener('click', (event) => {
    const bin = event.target.closest('sf-button-icon');
    const row = bin?.closest('tr[data-file]');
    if (row) ask(row);
  });
  reset?.addEventListener('click', () => {
    body.innerHTML = rows;
    docara.example.log('example', 'files restored');
  });
};

initialize();
