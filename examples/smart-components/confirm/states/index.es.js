// El estado de espera muestra un indicador en el botón pulsado. El ejemplo activa «Eliminar» pero no procesa la respuesta para que puedas observarlo.
const initialize = async () => {
  await customElements.whenDefined('sf-confirm');
  const confirm = document.querySelector('sf-confirm[data-specimen="pending"]');
  if (!confirm || confirm.dataset.exampleReady === 'true') return;
  confirm.dataset.exampleReady = 'true';
  confirm.confirm();
};

initialize();
