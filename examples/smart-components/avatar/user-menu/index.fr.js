// Le menu affiche le compte connecté, le profil, les notifications et le thème. La déconnexion est placée à la fin, à part.
const initialize = async () => {
  const root = document.querySelector('[data-solution-user="signed-in"]');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';
  await Promise.all(['sf-avatar', 'sf-menu-context'].map((tag) => customElements.whenDefined(tag)));
  const anchor = root.querySelector('[data-user-anchor]');
  const menu = root.querySelector('sf-menu-context');
  const result = root.querySelector('[data-user-result]');
  const themes = {system: 'Comme le système', light: 'Clair', dark: 'Sombre'};
  const preference = () => window.SF?.Loader?.themePreference ?? 'system';

  const render = () => {
    menu.entries = [
      {type: 'heading', text: 'Anna Belova · anna@example.com'},
      {id: 'profile', text: 'Profil', icon: 'person'},
      {id: 'notifications', text: 'Notifications', icon: 'notifications', value: '3'},
      {id: 'theme', text: 'Thème', icon: 'contrast', value: themes[preference()], submenu: Object.entries(themes).map(([id, text]) => (
        {id: `theme:${id}`, text, kind: 'radio', checked: preference() === id}
      ))},
      {id: 'settings', text: 'Réglages', icon: 'settings'},
      {type: 'separator'},
      {id: 'sign-out', text: 'Se déconnecter', icon: 'logout'},
    ];
  };

  render();
  anchor.addEventListener('click', () => menu.toggleFor(anchor, {align: 'start'}));
  anchor.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); menu.toggleFor(anchor); }
  });
  menu.addEventListener('sf-menu-context-select', (event) => {
    const {id} = event.detail;
    if (id === 'sign-out') {
      result.textContent = 'La page déconnecte l’utilisateur et affiche le bouton « Se connecter ».';
      return;
    }
    const theme = id.startsWith('theme:') ? id.slice(6) : null;
    const label = theme ? themes[theme] : menu.entries.find((entry) => entry.id === id)?.text;
    if (theme) SF.Loader?.setTheme(theme);
    result.textContent = label ? `Option sélectionnée : ${label}.` : 'Option sélectionnée.';
  });
  window.addEventListener('sf-theme-change', render);
};

initialize();
