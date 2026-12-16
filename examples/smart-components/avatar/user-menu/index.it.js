// Il menu dell’avatar identifica l’utente e raccoglie profilo, notifiche e tema. Il comando di uscita è separato in fondo.
const initialize = async () => {
  const root = document.querySelector('[data-solution-user="signed-in"]');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';
  await Promise.all(['sf-avatar', 'sf-menu-context'].map((tag) => customElements.whenDefined(tag)));
  const anchor = root.querySelector('[data-user-anchor]');
  const menu = root.querySelector('sf-menu-context');
  const result = root.querySelector('[data-user-result]');
  const themes = {system: 'Come nel sistema', light: 'Chiaro', dark: 'Scuro'};
  const preference = () => window.SF?.Loader?.themePreference ?? 'system';

  const render = () => {
    menu.entries = [
      {type: 'heading', text: 'Anna Bianchi · anna@example.com'},
      {id: 'profile', text: 'Profilo', icon: 'person'},
      {id: 'notifications', text: 'Notifiche', icon: 'notifications', value: '3'},
      {id: 'theme', text: 'Tema', icon: 'contrast', value: themes[preference()], submenu: Object.entries(themes).map(([id, text]) => (
        {id: `theme:${id}`, text, kind: 'radio', checked: preference() === id}
      ))},
      {id: 'settings', text: 'Impostazioni', icon: 'settings'},
      {type: 'separator'},
      {id: 'sign-out', text: 'Esci', icon: 'logout'},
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
    result.textContent = id === 'sign-out' ? 'La pagina termina la sessione e mostra il pulsante «Accedi».' : `Voce selezionata: ${id.startsWith('theme:') ? themes[id.slice(6)] : menu.entries.find(entry => entry.id === id)?.text ?? id}.`;
  });
  window.addEventListener('sf-theme-change', render);
};

initialize();
