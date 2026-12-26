// サブメニューは同じパネル内で開きます。ヘッダーは1レベル上に戻ります。
document.querySelectorAll('[data-context-menu-demo="drill"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const anchor = demo.querySelector('[data-menu-anchor]');
  const menu = demo.querySelector('sf-menu-context');
  const state = {sort: 'date', group: 'none'};
  const sorts = [['date', '変更日付で'], ['name', '名称により'], ['size', 'ファイルサイズで大きい順に並べます']];
  const groups = [['none', 'グループなし'], ['type', 'たとえば'], ['owner', '所有者により']];
  const render = () => {
    menu.entries = [
      {id: 'sort', text: '並べ替え', icon: 'sort', value: sorts.find(([id]) => id === state.sort)[1], submenu:
        sorts.map(([id, text]) => ({id: `sort:${id}`, text, kind: 'radio', checked: state.sort === id}))},
      {id: 'group', text: 'グループリング', icon: 'view_agenda', value: groups.find(([id]) => id === state.group)[1], submenu:
        groups.map(([id, text]) => ({id: `group:${id}`, text, kind: 'radio', checked: state.group === id}))},
      {type: 'separator'},
      {id: 'reset', text: 'デフォルトのビューを戻す', icon: 'restart_alt'},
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
