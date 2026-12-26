// Cada botón abre su panel con open(): los cuatro paneles vienen del mismo borde, por lo que sus anchuras se comparan lado a lado. El ejemplo dibuja a una anchura de escritorio (1280): en un marco más estrecho que 44rem cada panel lateral es toda la pantalla, como en un teléfono, y los cuatro tamaños se verían iguales.
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['drawer']);
  for (const button of document.querySelectorAll('[data-size-panel]')) {
    const drawer = document.getElementById(button.dataset.sizePanel);
    button.addEventListener('click', () => {
      // Un panel a la vez: el que se abre antes se cierra primero.
      for (const other of document.querySelectorAll('sf-drawer[open]')) if (other !== drawer) other.close();
      drawer.toggle();
    });
  }
};

start();
