// Le bouton « ⋯ » de la ligne ouvre le menu près du bouton et le clic droit
// l’ouvre près du pointeur. SF.menu.open renvoie l’entrée choisie ou null.
document.querySelectorAll('[data-context-menu-demo="page-menu"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const result = demo.querySelector('[data-menu-result]');
  const entries = [
    {id: 'open', text: 'Ouvrir', icon: 'open_in_new'},
    {id: 'rename', text: 'Renommer', icon: 'edit'},
    {type: 'separator'},
    {id: 'delete', text: 'Supprimer', icon: 'delete', danger: true},
  ];
  const report = (row, choice) => {
    result.textContent = choice
      ? `${row.dataset.file}: sélectionnés «${choice.entry?.text ?? choice.id}».`
      : `${row.dataset.file}: menu fermé sans sélection.`;
  };
  demo.querySelectorAll('[data-row-menu]').forEach((button) => {
    const row = button.closest('li');
    button.addEventListener('click', async () => {
      const choice = await globalThis.SF?.menu?.open({anchor: button, entries, label: `Actions sur le fichier ${row.dataset.file}`, returnTo: row});
      report(row, choice);
    });
  });
  demo.querySelectorAll('li').forEach((row) => {
    row.addEventListener('contextmenu', async (event) => {
      event.preventDefault();
      const choice = await globalThis.SF?.menu?.open({x: event.clientX, y: event.clientY, entries, label: `Actions sur le fichier ${row.dataset.file}`, returnTo: row});
      report(row, choice);
    });
  });
});
