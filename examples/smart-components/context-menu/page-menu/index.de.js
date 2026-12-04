// Ein Menü für alle Zeilen. „⋯“ öffnet es an der Schaltfläche,
// ein Rechtsklick am Zeiger. SF.menu.open liefert den ausgewählten Eintrag oder null.
document.querySelectorAll('[data-context-menu-demo="page-menu"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const result = demo.querySelector('[data-menu-result]');
  const entries = [
    {id: 'open', text: 'Öffnen', icon: 'open_in_new'},
    {id: 'rename', text: 'Umbenennen', icon: 'edit'},
    {type: 'separator'},
    {id: 'delete', text: 'Entfernen', icon: 'delete', danger: true},
  ];
  const report = (row, choice) => {
    result.textContent = choice
      ? `${row.dataset.file}: ausgewählt «${choice.entry?.text ?? choice.id}».`
      : `${row.dataset.file}: Menu geschlossen ohne Wahl.`;
  };
  demo.querySelectorAll('[data-row-menu]').forEach((button) => {
    const row = button.closest('li');
    button.addEventListener('click', async () => {
      const choice = await globalThis.SF?.menu?.open({anchor: button, entries, label: `Aktionen mit dem Datei ${row.dataset.file}`, returnTo: row});
      report(row, choice);
    });
  });
  demo.querySelectorAll('li').forEach((row) => {
    row.addEventListener('contextmenu', async (event) => {
      event.preventDefault();
      const choice = await globalThis.SF?.menu?.open({x: event.clientX, y: event.clientY, entries, label: `Aktionen mit dem Datei ${row.dataset.file}`, returnTo: row});
      report(row, choice);
    });
  });
});
