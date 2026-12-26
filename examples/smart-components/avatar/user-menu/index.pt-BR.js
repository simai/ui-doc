// O avatar abre um menu com os itens próprios da pessoa: quem está logado, perfil, notificações, tema e sair, último item, diferentemente dos demais.
const initialize = async () => {
  const root = document.querySelector('[data-solution-user="signed-in"]');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';
  await Promise.all(['sf-avatar', 'sf-menu-context'].map((tag) => customElements.whenDefined(tag)));
  const anchor = root.querySelector('[data-user-anchor]');
  const menu = root.querySelector('sf-menu-context');
  const result = root.querySelector('[data-user-result]');
  const themes = {system: 'Usar tema do sistema', light: 'Claro', dark: 'Escuro'};
  const preference = () => window.SF?.Loader?.themePreference ?? 'system';

  const render = () => {
    menu.entries = [
      {type: 'heading', text: 'Ana Braga · anna@example.com'},
      {id: 'profile', text: 'Perfil', icon: 'person'},
      {id: 'notifications', text: 'Notificações', icon: 'notifications', value: '3'},
      {id: 'theme', text: 'Tema', icon: 'contrast', value: themes[preference()], submenu: Object.entries(themes).map(([id, text]) => (
        {id: `theme:${id}`, text, kind: 'radio', checked: preference() === id}
      ))},
      {id: 'settings', text: 'Configurações', icon: 'settings'},
      {type: 'separator'},
      {id: 'sign-out', text: 'Sair', icon: 'logout'},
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
    result.textContent = id === 'sign-out' ? 'A página encerra a sessão e exibe o botão “Entrar”.' : `Opção selecionada: ${id.startsWith('theme:') ? themes[id.slice(6)] : menu.entries.find(entry => entry.id === id)?.text ?? id}.`;
  });
  window.addEventListener('sf-theme-change', render);
};

initialize();
