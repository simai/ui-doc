(async () => {
  await Promise.all(['sf-list', 'sf-progress-bar', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const TASKS = [
    {id: 'theme', text: '設定を選択', time: '1 1分'},
    {id: 'logo', text: 'ロゴを追加する', time: '2 ミニ'},
    {id: 'page', text: '最初のページを作成', time: '5 1分'},
    {id: 'domain', text: 'ドメインを接続', time: '5 1分'},
    {id: 'team', text: '同僚を呼び出す', time: '1 1分'},
  ];
  const card = document.querySelector('#start-card');
  const list = document.querySelector('#start-list');
  const bar = document.querySelector('#start-bar');
  const count = document.querySelector('#start-count');
  const lead = document.querySelector('#start-lead');
  const hiddenNote = document.querySelector('#start-hidden');
  const live = document.querySelector('#start-live');
  let done = new Set();

  // 作成された—それは文字列内のアイコンとテキストです。文字列の新しい状態はありません。
  const row = (task) => (done.has(task.id)
    ? {id: task.id, text: task.text, supporting: '完了', icon: 'check_circle'}
    : {id: task.id, text: task.text, supporting: task.time, icon: 'radio_button_unchecked'});
  const draw = () => {
    const n = done.size;
    const all = n === TASKS.length;
    list.setItems({items: TASKS.map(row), options: {hasMore: false}});
    bar.setAttribute('value', String(Math.round((n / TASKS.length) * 100)));
    bar.setAttribute('value-text', `${n} から ${TASKS.length} 課題`);
    if (all) bar.setAttribute('status', 'success'); else bar.removeAttribute('status');
    count.textContent = `${n} から ${TASKS.length}`;
    lead.textContent = all ? 'すべてが完了 - サイトが動作します. 次の入力でリストが表示されません.' : 'サイトは、これらの5つのことを行うときに稼ぐ。.';
    card.hidden = false;
    hiddenNote.hidden = true;
  };
  const show = (state) => {
    done = new Set(state === 'none' ? [] : state === 'all' ? TASKS.map((task) => task.id) : ['theme', 'logo', 'page']);
    draw();
  };

  // この製品では、文字列でタスクを登録し、タスクが完了した際にサーバーがマークを付けます。この操作で、タスクを即座にマークできます。
  list.addEventListener('sf-list-open', (event) => {
    const task = TASKS.find((item) => item.id === event.detail?.id);
    if (!task || done.has(task.id)) return;
    done.add(task.id);
    draw();
    live.textContent = done.size === TASKS.length ? 'すべてが完了 - サイトが動作します。' : `完了: ${task.text}. ${done.size} から ${TASKS.length}`;
  });
  document.querySelector('#start-hide').addEventListener('click', () => {
    card.hidden = true;
    hiddenNote.hidden = false;
    hiddenNote.focus();
    live.textContent = 'リスト隠し';
  });
  document.querySelector('#start-state').addEventListener('sf-button-group-change', (event) => show(event.detail?.value ?? 'some'));
  show('some');
})();
