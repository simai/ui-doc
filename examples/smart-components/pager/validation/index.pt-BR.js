// A página decide se a pessoa pode sair do registro: cancela a solicitação enquanto o registro possui edições não salvas.
const initialize = async () => {
  await customElements.whenDefined('sf-pager');
  const pager = document.querySelector('#pager-validation');
  if (!pager || pager.dataset.exampleReady === 'true') return;
  pager.dataset.exampleReady = 'true';
  pager.items = [{id: '1040', title: 'Solicitação nº 1040'}, {id: '1041', title: 'Solicitação nº 1041'}, {id: '1042', title: 'Solicitação nº 1042'}, {id: '1043', title: 'Solicitação nº 1043'}];
  const dirty = document.querySelector('#pager-validation-dirty');
  const status = document.querySelector('#pager-validation-status');
  pager.addEventListener('sf-pager-navigate', (event) => {
    if (dirty.checked) {
      event.preventDefault();
      status.textContent = 'Primeiro, salve as alterações na solicitação.';
    }
  });
  pager.addEventListener('sf-pager-change', ({detail}) => {
    status.textContent = `Aberta ${detail.item?.title ?? 'solicitação'}.`;
  });
};

initialize();
