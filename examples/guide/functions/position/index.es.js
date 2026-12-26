const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
const SIDES = {'block-end': 'abajo', 'block-start': 'arriba (sin espacio debajo)', 'inline-start': 'a la izquierda', 'inline-end': 'a la derecha'};

// SF.Position mantiene el panel junto al botón durante el desplazamiento y los cambios de tamaño.
// Si falta espacio, lo coloca arriba o lo desplaza hacia dentro.
const start = async () => {
  const SF = await sfReady();
  const anchor = document.getElementById('position-anchor');
  const panel = document.getElementById('position-panel');
  const scroller = anchor.closest('.position-scroller');
  scroller.scrollTop = scroller.scrollHeight;
  SF.Position.anchor(anchor, panel, {
    side: 'block-end',
    onPosition: ({side}) => { panel.querySelector('[data-side]').textContent = SIDES[side] ?? side; },
  });
};

start();
