const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['bulk-actions']);
  const bar = document.querySelector('#bulk-all');
  const said = document.querySelector('#bulk-all-said');

  // O scope indica para que as ações são direcionadas: as linhas na tela ou todas as que estão abaixo do filtro.
  bar.addEventListener('sf-bulk-actions-action', (event) => {
    const {id, scope, count} = event.detail;
    said.textContent = `Ação ${bar.actions.find(action => action.id === id)?.text ?? id}: ${scope === 'all' ? 'todos os resultados do filtro' : 'Selecionados na página'}, ${count}.`;
    bar.result({id, ok: count, failed: []});
  });
  bar.addEventListener('sf-bulk-actions-clear', () => {
    bar.count = 12; // O exemplo mantém a seleção da página atual
  });
};

start();
