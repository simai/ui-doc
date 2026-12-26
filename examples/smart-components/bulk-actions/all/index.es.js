const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['bulk-actions']);
  const bar = document.querySelector('#bulk-all');
  const said = document.querySelector('#bulk-all-said');

  // scope indica si la acción afecta a las filas visibles o a todos los resultados del filtro.
  bar.addEventListener('sf-bulk-actions-action', (event) => {
    const {id, scope, count} = event.detail;
    said.textContent = `Acción ${bar.actions.find(action => action.id === id)?.text ?? id}: ${scope === 'all' ? 'todos los resultados del filtro' : 'seleccionados en la página'}, ${count}.`;
    bar.result({id, ok: count, failed: []});
  });
  bar.addEventListener('sf-bulk-actions-clear', () => {
    bar.count = 12; // el ejemplo conserva la selección de esta página
  });
};

start();
