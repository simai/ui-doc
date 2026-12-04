// O contêiner é a região dinâmica. Cada mensagem se remove ao fechar. Enquanto a mensagem estiver visível, a página guarda o arquivo para que a ação “Restaurar” possa recuperá-lo.
const list = document.querySelector('#toast-undo-files');
const container = document.querySelector('#toast-undo-container');
const button = document.querySelector('#toast-undo-delete');

button.addEventListener('click', async () => {
  const file = list.firstElementChild;
  if (!file) return;
  file.remove();
  const toast = document.createElement('sf-toast');
  toast.setAttribute('status', 'info');
  toast.setAttribute('icon', 'delete');
  toast.setAttribute('heading', `${file.textContent} está na lixeira`);
  toast.setAttribute('action-text', 'Restaurar');
  toast.setAttribute('action', 'undo');
  toast.setAttribute('duration', '8000');
  toast.setAttribute('close-label', 'Fechar mensagem');
  container.append(toast);
  await customElements.whenDefined('sf-toast');

  const restoreFile = () => {
    list.prepend(file);
    toast.close();
  };
  toast.onAction((action) => {
    if (action === 'undo') restoreFile();
  });
  toast.onClose(() => console.log('Mensagem fechada'));
});
