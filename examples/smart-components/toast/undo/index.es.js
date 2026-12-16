// El contenedor es la región viva; cada tostada se elimina cuando se cierra. La página mantiene el archivo eliminado hasta que la tostada se ha ido, por lo que “Reset” puede volver a ponerlo.
const list = document.querySelector('#toast-undo-files');
const container = document.querySelector('#toast-undo-container');
const button = document.querySelector('#toast-undo-delete');

button.addEventListener('click', async () => {
  const file = list.firstElementChild;
  if (!file) return;
  file.remove();
  await customElements.whenDefined('sf-toast');
  const toast = document.createElement('sf-toast');
  toast.setAttribute('status', 'info');
  toast.setAttribute('icon', 'delete');
  toast.setAttribute('heading', `${file.textContent} en la papelera`);
  toast.setAttribute('action-text', 'Restaurar');
  toast.setAttribute('action', 'undo');
  toast.setAttribute('duration', '8000');
  toast.setAttribute('close-label', 'Cerrar mensaje');
  container.append(toast);

  const restoreFile = () => {
    list.prepend(file);
    toast.close();
  };
  toast.onAction((action) => {
    if (action === 'undo') restoreFile();
  });
  toast.onClose(() => console.log('Mensaje cerrado'));
});
