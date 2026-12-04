// La página decide si la persona puede dejar el registro: cancela la solicitud mientras que el registro tiene ediciones no guardadas.
const initialize = async () => {
  await customElements.whenDefined('sf-pager');
  const pager = document.querySelector('#pager-validation');
  if (!pager || pager.dataset.exampleReady === 'true') return;
  pager.dataset.exampleReady = 'true';
  pager.items = [{id: '1040', title: 'Solicitud n.º 1040'}, {id: '1041', title: 'Solicitud n.º 1041'}, {id: '1042', title: 'Solicitud n.º 1042'}, {id: '1043', title: 'Solicitud n.º 1043'}];
  const dirty = document.querySelector('#pager-validation-dirty');
  const status = document.querySelector('#pager-validation-status');
  pager.addEventListener('sf-pager-navigate', (event) => {
    if (dirty.checked) {
      event.preventDefault();
      status.textContent = 'Guarda los cambios de la solicitud antes de continuar.';
    }
  });
  pager.addEventListener('sf-pager-change', ({detail}) => {
    status.textContent = `Abierta ${detail.item?.title ?? 'solicitud'}.`;
  });
};

initialize();
