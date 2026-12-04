// Este ejemplo simula una denegación de acceso al portapapeles en el iframe
// y a la alternativa de copia, como sucede en un iframe sin permiso de acceso.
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

// El botón selecciona la clave e indica encima el atajo para copiarla.
// La página solo muestra qué contiene el portapapeles.
button.addEventListener('sf-button-copy-copy-failed', (event) => {
  document.querySelector('[data-buffer]').textContent = `vacío: el navegador ha denegado el acceso (${event.detail.code})`;
});
