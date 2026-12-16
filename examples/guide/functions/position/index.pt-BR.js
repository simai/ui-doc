const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
const SIDES = {'block-end': 'abaixo', 'block-start': 'acima (espaço insuficiente abaixo)', 'inline-start': 'left', 'inline-end': 'right'};

// O painel se ancora ao botão uma única vez. SF.Position o acompanha enquanto o
// quadro rola ou muda de tamanho. Na borda inferior, ele muda de lado e se mantém dentro do quadro.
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
