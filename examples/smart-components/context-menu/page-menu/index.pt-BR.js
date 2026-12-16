// Um menu para cada linha: «⋯» abre-o no botão, o botão direito no indicador. SF.menu.open responde com a linha escolhida ou nulo.
document.querySelectorAll('[data-context-menu-demo="page-menu"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const result = demo.querySelector('[data-menu-result]');
  const entries = [
    {id: 'open', text: 'Abrir', icon: 'open_in_new'},
    {id: 'rename', text: 'Renomear', icon: 'edit'},
    {type: 'separator'},
    {id: 'delete', text: 'Excluir', icon: 'delete', danger: true},
  ];
  const report = (row, choice) => {
    result.textContent = choice
      ? `${row.dataset.file}: Escolhido «${choice.entry?.text ?? choice.id}».`
      : `${row.dataset.file}: Menu fechado sem seleção.`;
  };
  demo.querySelectorAll('[data-row-menu]').forEach((button) => {
    const row = button.closest('li');
    button.addEventListener('click', async () => {
      const choice = await globalThis.SF?.menu?.open({anchor: button, entries, label: `Ações do arquivo ${row.dataset.file}`, returnTo: row});
      report(row, choice);
    });
  });
  demo.querySelectorAll('li').forEach((row) => {
    row.addEventListener('contextmenu', async (event) => {
      event.preventDefault();
      const choice = await globalThis.SF?.menu?.open({x: event.clientX, y: event.clientY, entries, label: `Ações do arquivo ${row.dataset.file}`, returnTo: row});
      report(row, choice);
    });
  });
});
