// Cet exemple simule un refus d’accès au presse-papiers. Pour cette action, le cadre refuse aussi la copie de secours.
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

// Le bouton sélectionne la clé et affiche le raccourci permettant de la copier. La page indique uniquement le contenu du presse-papiers.
button.addEventListener('sf-button-copy-copy-failed', (event) => {
  document.querySelector('[data-buffer]').textContent = `Aucune valeur : le navigateur a refusé la copie (${event.detail.code})`;
});
