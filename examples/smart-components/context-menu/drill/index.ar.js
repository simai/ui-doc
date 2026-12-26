// فتح القوائم الفرعية في نفس اللوحة ؛ يؤدي الرأس إلى مستوى.
document.querySelectorAll('[data-context-menu-demo="drill"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const anchor = demo.querySelector('[data-menu-anchor]');
  const menu = demo.querySelector('sf-menu-context');
  const state = {sort: 'date', group: 'none'};
  const sorts = [['date', 'حسب تاريخ التعديل'], ['name', 'بالاسم'], ['size', 'حسب حجم الملف، الأكبر أولاً']];
  const groups = [['none', 'لا تجميع'], ['type', 'حسب النوع'], ['owner', 'حسب المالك']];
  const render = () => {
    menu.entries = [
      {id: 'sort', text: 'فرز', icon: 'sort', value: sorts.find(([id]) => id === state.sort)[1], submenu:
        sorts.map(([id, text]) => ({id: `sort:${id}`, text, kind: 'radio', checked: state.sort === id}))},
      {id: 'group', text: 'التجميع', icon: 'view_agenda', value: groups.find(([id]) => id === state.group)[1], submenu:
        groups.map(([id, text]) => ({id: `group:${id}`, text, kind: 'radio', checked: state.group === id}))},
      {type: 'separator'},
      {id: 'reset', text: 'استعد العرض الافتراضي', icon: 'restart_alt'},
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
