// El contenedor está en la página de la primera carga y es la región viva: un brindis puesto en él se lee, por lo que el brindis en sí no necesita papel. El recipiente decide la esquina, el orden y el espacio; cada tostada se elimina cuando se cierra o cuando se acaba su tiempo.
const initializeToastContainer = () => {
  const trigger = document.getElementById('toast-container-trigger');
  const container = document.getElementById('toast-container-demo');
  if (!trigger || !container || trigger.dataset.exampleReady === 'true') return;
  trigger.dataset.exampleReady = 'true';

  trigger.addEventListener('click', () => {
    const toast = document.createElement('sf-toast');
    toast.setAttribute('status', 'success');
    toast.setAttribute('icon', 'check_circle');
    toast.setAttribute('heading', 'Borrador guardado');
    toast.setAttribute('duration', '5000');
    toast.setAttribute('close-label', 'Cerrar mensaje');
    container.append(toast);
  });
};

initializeToastContainer();
