// Os submenus abrem no mesmo painel; o cabeçalho retorna um nível acima.
document.querySelectorAll('[data-context-menu-demo="drill"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const anchor = demo.querySelector('[data-menu-anchor]');
  const menu = demo.querySelector('sf-menu-context');
  const state = {sort: 'date', group: 'none'};
  const sorts = [['date', 'Por data de modificação'], ['name', 'Por nome'], ['size', 'Por tamanho do arquivo, do maior para o menor']];
  const groups = [['none', 'Sem grupos'], ['type', 'Por tipo'], ['owner', 'Por dono']];
  const render = () => {
    menu.entries = [
      {id: 'sort', text: 'Ordenação', icon: 'sort', value: sorts.find(([id]) => id === state.sort)[1], submenu:
        sorts.map(([id, text]) => ({id: `sort:${id}`, text, kind: 'radio', checked: state.sort === id}))},
      {id: 'group', text: 'Agrupamento', icon: 'view_agenda', value: groups.find(([id]) => id === state.group)[1], submenu:
        groups.map(([id, text]) => ({id: `group:${id}`, text, kind: 'radio', checked: state.group === id}))},
      {type: 'separator'},
      {id: 'reset', text: 'Retornar a vista padrão', icon: 'restart_alt'},
    ];
  };
  render();
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    const [key, value] = event.detail.id.split(':');
    if (value) state[key] = value;
    if (event.detail.id === 'reset') Object.assign(state, {sort: 'date', group: 'none'});
    render();
  });
});
