// Pide confirmación en la fila: las demás personas también perderán el archivo compartido.
// La papelera convierte la fila en una pregunta. «Eliminar» aparece en rojo.
// «Cancelar» restaura la fila y devuelve el foco a la papelera.
// «Restaurar archivos» reinicia el ejemplo después de eliminar un archivo.
const initialize = async () => {
  // El cargador registra sf-confirm cuando el componente se inserta en la página.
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
    confirm.setAttribute('question', `¿Eliminar «${row.dataset.name}»? Todos los miembros del proyecto perderán el archivo.`);
    confirm.setAttribute('confirm-id', row.dataset.file);
    confirm.setAttribute('accept-text', 'Eliminar');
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
