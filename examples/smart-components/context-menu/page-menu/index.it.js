// Tutte le righe condividono lo stesso menu. «⋯» lo apre accanto al pulsante, il clic destro nella posizione del puntatore. SF.menu.open restituisce la voce scelta o null.
document.querySelectorAll('[data-context-menu-demo="page-menu"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const result = demo.querySelector('[data-menu-result]');
  const entries = [
    {id: 'open', text: 'Apri', icon: 'open_in_new'},
    {id: 'rename', text: 'Rinomina', icon: 'edit'},
    {type: 'separator'},
    {id: 'delete', text: 'Elimina', icon: 'delete', danger: true},
  ];
  const report = (row, choice) => {
    result.textContent = choice
      ? `${row.dataset.file}: selezionato «${choice.entry?.text ?? choice.id}».`
      : `${row.dataset.file}: menu chiuso senza opzione.`;
  };
  demo.querySelectorAll('[data-row-menu]').forEach((button) => {
    const row = button.closest('li');
    button.addEventListener('click', async () => {
      const choice = await globalThis.SF?.menu?.open({anchor: button, entries, label: `Azioni sul file ${row.dataset.file}`, returnTo: row});
      report(row, choice);
    });
  });
  demo.querySelectorAll('li').forEach((row) => {
    row.addEventListener('contextmenu', async (event) => {
      event.preventDefault();
      const choice = await globalThis.SF?.menu?.open({x: event.clientX, y: event.clientY, entries, label: `Azioni sul file ${row.dataset.file}`, returnTo: row});
      report(row, choice);
    });
  });
});
