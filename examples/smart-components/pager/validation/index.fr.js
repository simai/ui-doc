// La page empêche la navigation tant que la fiche contient des modifications non enregistrées.
const initialize = async () => {
  await customElements.whenDefined('sf-pager');
  const pager = document.querySelector('#pager-validation');
  if (!pager || pager.dataset.exampleReady === 'true') return;
  pager.dataset.exampleReady = 'true';
  pager.items = [{id: '1040', title: 'Demande nº 1040'}, {id: '1041', title: 'Demande nº 1041'}, {id: '1042', title: 'Demande nº 1042'}, {id: '1043', title: 'Demande nº 1043'}];
  const dirty = document.querySelector('#pager-validation-dirty');
  const status = document.querySelector('#pager-validation-status');
  pager.addEventListener('sf-pager-navigate', (event) => {
    if (dirty.checked) {
      event.preventDefault();
      status.textContent = 'Enregistrez d’abord les modifications.';
    }
  });
  pager.addEventListener('sf-pager-change', ({detail}) => {
    status.textContent = `Fiche ouverte : ${detail.item?.title ?? 'demande'}.`;
  });
};

initialize();
