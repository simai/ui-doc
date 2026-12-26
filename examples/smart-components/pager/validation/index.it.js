// Finché il record contiene modifiche non salvate, la pagina annulla la richiesta di navigazione.
const initialize = async () => {
  await customElements.whenDefined('sf-pager');
  const pager = document.querySelector('#pager-validation');
  if (!pager || pager.dataset.exampleReady === 'true') return;
  pager.dataset.exampleReady = 'true';
  pager.items = [{id: '1040', title: 'Richiesta № 1040'}, {id: '1041', title: 'Richiesta № 1041'}, {id: '1042', title: 'Richiesta № 1042'}, {id: '1043', title: 'Richiesta № 1043'}];
  const dirty = document.querySelector('#pager-validation-dirty');
  const status = document.querySelector('#pager-validation-status');
  pager.addEventListener('sf-pager-navigate', (event) => {
    if (dirty.checked) {
      event.preventDefault();
      status.textContent = 'Salva prima le modifiche alla richiesta.';
    }
  });
  pager.addEventListener('sf-pager-change', ({detail}) => {
    status.textContent = `Aperta ${detail.item?.title ?? 'richiesta'}.`;
  });
};

initialize();
