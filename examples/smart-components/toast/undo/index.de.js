// Der Container ist die Live-Region. Solange die Meldung offen ist, hält die Seite
// die gelöschte Datei für die Aktion „Wiederherstellen“ bereit.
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
  toast.setAttribute('heading', `${file.textContent} im Papierkorb`);
  toast.setAttribute('action-text', 'Wiederherstellen');
  toast.setAttribute('action', 'undo');
  toast.setAttribute('duration', '8000');
  toast.setAttribute('close-label', 'Meldung schließen');
  container.append(toast);

  const restoreFile = () => {
    list.prepend(file);
    toast.close();
  };
  toast.onAction((action) => {
    if (action === 'undo') restoreFile();
  });
  toast.onClose(() => console.log('Meldung geschlossen'));
});
