const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['bulk-actions', 'checkbox']);
  const bar = document.querySelector('#bulk-bar');
  const list = document.querySelector('#bulk-orders');
  let archived = [];

  bar.actions = [
    {id: 'paid', text: 'Marcar como pagos', icon: 'payments', 'done-text': 'Marcados'},
    {id: 'export', text: 'Exportar', icon: 'download', 'done-text': 'Exportado'},
    {id: 'archive', text: 'Arquivar', icon: 'archive', undo: true},
    {id: 'delete', text: 'Excluir', icon: 'delete', status: 'danger', 'done-text': 'Removido'},
  ];

  // A lista possui a seleção: ela escreve o valor de count em cada alteração.
  const boxes = () => [...list.querySelectorAll('sf-checkbox')];
  const selected = () => boxes().filter((box) => box.checked);
  const update = () => {
    bar.count = selected().length;
    bar.pageCount = boxes().length;
  };
  list.addEventListener('change', update);

  // A bar pede (e pede novamente antes de uma ação perigosa); a lista faz o trabalho.
  bar.addEventListener('sf-bulk-actions-action', (event) => {
    const {id} = event.detail;
    const rows = selected().map((box) => box.closest('li'));
    if (id === 'archive') archived = rows;
    if (id === 'archive' || id === 'delete') rows.forEach((row) => row.remove());
    else selected().forEach((box) => { box.checked = false; });
    bar.result({id, ok: rows.length, failed: []});
    update();
  });

  // «Cancelar» in the notice of a reversible action: the list puts the rows back.
  bar.addEventListener('sf-bulk-actions-undo', () => {
    archived.forEach((row) => { row.querySelector('sf-checkbox').checked = false; });
    const order = (row) => Number(row.querySelector('sf-checkbox').dataset.id);
    list.append(...[...list.children, ...archived].sort((a, b) => order(a) - order(b)));
    archived = [];
    update();
  });

  // Tecla × e Escape: a lista remove a seleção.
  bar.addEventListener('sf-bulk-actions-clear', () => {
    boxes().forEach((box) => { box.checked = false; });
    update();
  });
};

start();
