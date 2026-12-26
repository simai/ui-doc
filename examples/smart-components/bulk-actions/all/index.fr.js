const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['bulk-actions']);
  const bar = document.querySelector('#bulk-all');
  const said = document.querySelector('#bulk-all-said');

  // scope indique si l’action concerne les lignes affichées ou tous les résultats du filtre.
  bar.addEventListener('sf-bulk-actions-action', (event) => {
    const {id, scope, count} = event.detail;
    const action = bar.actions.find((action) => action.id === id);
    const targets = scope === 'all' ? 'tous les résultats du filtre' : 'les éléments sélectionnés sur la page';
    said.textContent = `${action?.text ?? 'Action effectuée'} : ${targets}, ${count}.`;
    bar.result({id, ok: count, failed: []});
  });
  bar.addEventListener('sf-bulk-actions-clear', () => {
    bar.count = 12; // L’exemple conserve la sélection de la page.
  });
};

start();
