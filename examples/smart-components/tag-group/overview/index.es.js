const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['tag-group', 'tag']);
  const group = document.querySelector('#tag-group-cities');
  const left = document.querySelector('#tag-group-cities-left');

  // La cruz y Borrar sólo preguntar: la página elimina la etiqueta en sí.
  group.addEventListener('sf-tag-close', (event) => {
    event.target.remove();
    // Sólo las etiquetas propias del grupo: las copias en “+N” pertenecen a su popup.
    const count = group.querySelectorAll(':scope > sf-tag').length;
    left.textContent = count ? `Ciudades seleccionadas: ${count}.` : 'No se ha seleccionado ninguna ciudad.';
  });
};

start();
