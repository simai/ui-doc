// El avatar abre un menú de las cosas propias de la persona: que está firmado en, perfil, notificaciones, tema, y sign-out último, aparte del resto.
const initialize = async () => {
  const root = document.querySelector('[data-solution-user="signed-in"]');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';
  await Promise.all(['sf-avatar', 'sf-menu-context'].map((tag) => customElements.whenDefined(tag)));
  const anchor = root.querySelector('[data-user-anchor]');
  const menu = root.querySelector('sf-menu-context');
  const result = root.querySelector('[data-user-result]');
  const themes = {system: 'Según el sistema', light: 'Claro', dark: 'Oscuro'};
  const preference = () => window.SF?.Loader?.themePreference ?? 'system';

  const render = () => {
    menu.entries = [
      {type: 'heading', text: 'Ana Beltrán · anna@example.com'},
      {id: 'profile', text: 'Perfil', icon: 'person'},
      {id: 'notifications', text: 'Notificaciones', icon: 'notifications', value: '3'},
      {id: 'theme', text: 'Tema', icon: 'contrast', value: themes[preference()], submenu: Object.entries(themes).map(([id, text]) => (
        {id: `theme:${id}`, text, kind: 'radio', checked: preference() === id}
      ))},
      {id: 'settings', text: 'Ajustes', icon: 'settings'},
      {type: 'separator'},
      {id: 'sign-out', text: 'Cerrar sesión', icon: 'logout'},
    ];
  };

  render();
  anchor.addEventListener('click', () => menu.toggleFor(anchor, {align: 'start'}));
  anchor.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); menu.toggleFor(anchor); }
  });
  menu.addEventListener('sf-menu-context-select', (event) => {
    const {id} = event.detail;
    if (id.startsWith('theme:')) SF.Loader?.setTheme(id.slice(6));
    result.textContent = id === 'sign-out' ? 'La página cierra la sesión y muestra el botón «Iniciar sesión».' : `Opción seleccionada ${id.startsWith('theme:') ? themes[id.slice(6)] : menu.entries.find(entry => entry.id === id)?.text ?? id}.`;
  });
  window.addEventListener('sf-theme-change', render);
};

initialize();
