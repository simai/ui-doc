// Per simulare un frame privo di accesso agli appunti, durante questa pressione disabilita sia la
// copia diretta sia il metodo alternativo.
const button = document.querySelector('sf-button-copy');
button.addEventListener('click', () => {
  const clipboard = navigator.clipboard;
  const writeText = clipboard?.writeText;
  const execCommand = document.execCommand;
  if (clipboard) clipboard.writeText = () => Promise.reject(new DOMException('Write permission denied.', 'NotAllowedError'));
  document.execCommand = () => false;
  setTimeout(() => {
    if (clipboard) delete clipboard.writeText;
    if (clipboard && clipboard.writeText !== writeText) clipboard.writeText = writeText;
    document.execCommand = execCommand;
  }, 1000);
}, true);

// Il pulsante ha selezionato la chiave e mostra la scorciatoia per copiarla. La pagina indica soltanto
// cosa contengono gli appunti.
button.addEventListener('sf-button-copy-copy-failed', (event) => {
  document.querySelector('[data-buffer]').textContent = `vuoto — browser negato l’accesso (${event.detail.code})`;
});
