const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  const element = document.querySelector('#workspace-script');
  const workspace = SF.workspace(element);
  const state = document.querySelector('#workspace-state');
  const layouts = { narrow: 'estrecha', split: 'dividida', wide: 'amplia' };
  const show = () => {
    const view = workspace.view === 'list' ? 'lista' : 'conversación';
    const panel = workspace.panelOpen ? 'abierto' : 'cerrado';
    state.textContent = `Vista: ${view}. Panel: ${panel}. Disposición: ${layouts[workspace.layout]}.`;
  };

  document.querySelector('#workspace-list').addEventListener('click', () => workspace.show('list'));
  document.querySelector('#workspace-main').addEventListener('click', () => workspace.show('main'));
  document.querySelector('#workspace-panel').addEventListener('click', () => workspace.panel());

  // Los eventos se emiten al llamar a un método, cambiar un atributo o pulsar el botón Volver.
  element.addEventListener('sf-workspace-view', show);
  element.addEventListener('sf-workspace-panel', show);
  show();
};

start();
