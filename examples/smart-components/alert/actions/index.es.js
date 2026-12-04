// El mensaje se queda donde está: la página hace la acción. Cerrar se recuerda en memoria aquí; un sitio lo guardaría para la persona.
const dismissed = new Set();
const saveDismissed = (key) => dismissed.add(key);

const initialize = async () => {
  await customElements.whenDefined('sf-alert');
  const alert = document.querySelector('#alert-actions');
  const state = document.querySelector('#alert-actions-state');
  if (!alert || alert.dataset.exampleReady === 'true') return;
  alert.dataset.exampleReady = 'true';

  const openAddressForm = () => { state.textContent = 'La página abriría el formulario de dirección.'; };
  alert.onAction((action) => {
    if (action === 'edit-address') openAddressForm();
  });
  alert.onClose(() => {
    saveDismissed('delivery-warning');
    state.textContent = `Mensaje cerrado; guardado: ${[...dismissed].join(', ')}`;
  });
};

initialize();
