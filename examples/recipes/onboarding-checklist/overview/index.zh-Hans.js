(async () => {
  await Promise.all(['sf-list', 'sf-progress-bar', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const TASKS = [
    {id: 'theme', text: '选择外观', time: '1 分钟'},
    {id: 'logo', text: '添加徽标', time: '2 分钟'},
    {id: 'page', text: '创建第一个页面', time: '5 分钟'},
    {id: 'domain', text: '绑定域名', time: '5 分钟'},
    {id: 'team', text: '邀请同事', time: '1 分钟'},
  ];
  const card = document.querySelector('#start-card');
  const list = document.querySelector('#start-list');
  const bar = document.querySelector('#start-bar');
  const count = document.querySelector('#start-count');
  const lead = document.querySelector('#start-lead');
  const hiddenNote = document.querySelector('#start-hidden');
  const live = document.querySelector('#start-live');
  let done = new Set();

  // 已完成的任务用行内图标和文字表示，无需添加新的行状态。
  const row = (task) => (done.has(task.id)
    ? {id: task.id, text: task.text, supporting: '完成', icon: 'check_circle'}
    : {id: task.id, text: task.text, supporting: task.time, icon: 'radio_button_unchecked'});
  const draw = () => {
    const n = done.size;
    const all = n === TASKS.length;
    list.setItems({items: TASKS.map(row), options: {hasMore: false}});
    bar.setAttribute('value', String(Math.round((n / TASKS.length) * 100)));
    bar.setAttribute('value-text', `已完成 ${n}/${TASKS.length} 项任务`);
    if (all) bar.setAttribute('status', 'success'); else bar.removeAttribute('status');
    count.textContent = `已完成 ${n}/${TASKS.length}`;
    lead.textContent = all ? '全部完成，网站已上线。下次登录时将不再显示此列表。' : '完成这五项任务后网站即可上线，顺序不限。';
    card.hidden = false;
    hiddenNote.hidden = true;
  };
  const show = (state) => {
    done = new Set(state === 'none' ? [] : state === 'all' ? TASKS.map((task) => task.id) : ['theme', 'logo', 'page']);
    draw();
  };

  // 在实际产品中，单击行会打开任务，完成后由服务器标记。此演示在单击时直接标记为完成。
  list.addEventListener('sf-list-open', (event) => {
    const task = TASKS.find((item) => item.id === event.detail?.id);
    if (!task || done.has(task.id)) return;
    done.add(task.id);
    draw();
    live.textContent = done.size === TASKS.length ? '全部完成，网站已上线' : `已完成：${task.text}。进度：${done.size}/${TASKS.length}`;
  });
  document.querySelector('#start-hide').addEventListener('click', () => {
    card.hidden = true;
    hiddenNote.hidden = false;
    hiddenNote.focus();
    live.textContent = '列表已隐藏';
  });
  document.querySelector('#start-state').addEventListener('sf-button-group-change', (event) => show(event.detail?.value ?? 'some'));
  show('some');
})();
