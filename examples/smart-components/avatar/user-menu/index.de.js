customElements.whenDefined('sf-avatar').then(() => {
  SF.language.register('sf-avatar', 'de', {
    "aria-label": "Avatar",
    "status-online": "online",
    "status-away": "abwesend",
    "status-offline": "offline"
  });
  SF.language.register('sf-badge', 'de', {
    "count": {
      "one": "{count} ungelesene Nachricht",
      "other": "{count} ungelesene Nachrichten"
    },
    "dot": "Neuer Inhalt"
  });
});

// Der Avatar öffnet das Benutzermenü mit Konto, Profil, Benachrichtigungen
// und Designmodus. Abmelden steht am Ende und ist abgetrennt.
const initialize = async () => {
  const root = document.querySelector('[data-solution-user="signed-in"]');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';
  await Promise.all(['sf-avatar', 'sf-menu-context'].map((tag) => customElements.whenDefined(tag)));
  const anchor = root.querySelector('[data-user-anchor]');
  const menu = root.querySelector('sf-menu-context');
  const result = root.querySelector('[data-user-result]');
  const themes = {system: 'Systemeinstellung', light: 'Hell', dark: 'Dunkel'};
  const preference = () => window.SF?.Loader?.themePreference ?? 'system';

  const render = () => {
    menu.entries = [
      {type: 'heading', text: 'Anna Berger · anna@example.com'},
      {id: 'profile', text: 'Profil', icon: 'person'},
      {id: 'notifications', text: 'Benachrichtigungen', icon: 'notifications', value: '3'},
      {id: 'theme', text: 'Designmodus', icon: 'contrast', value: themes[preference()], submenu: Object.entries(themes).map(([id, text]) => (
        {id: `theme:${id}`, text, kind: 'radio', checked: preference() === id}
      ))},
      {id: 'settings', text: 'Einstellungen', icon: 'settings'},
      {type: 'separator'},
      {id: 'sign-out', text: 'Abmelden', icon: 'logout'},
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
    result.textContent = id === 'sign-out' ? 'Die Seite meldet die Person ab und zeigt die Schaltfläche „Anmelden“.' : `Ausgewählter Menüpunkt: ${id}.`;
  });
  window.addEventListener('sf-theme-change', render);
};

initialize();
