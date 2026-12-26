(async () => {
  await Promise.all(['sf-list', 'sf-progress-bar', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const TASKS = [
    {id: 'theme', text: '디자인 선택', time: '1 분'},
    {id: 'logo', text: '로고 추가', time: '2 분분분분분분분분분분분분분분분분분분분분분분분분분분분분분분분분분분분분분분분분분분분'},
    {id: 'page', text: '첫 페이지 만들기', time: '5 분'},
    {id: 'domain', text: '도메인 연결', time: '5 분'},
    {id: 'team', text: '동료 초대', time: '1 분'},
  ];
  const card = document.querySelector('#start-card');
  const list = document.querySelector('#start-list');
  const bar = document.querySelector('#start-bar');
  const count = document.querySelector('#start-count');
  const lead = document.querySelector('#start-lead');
  const hiddenNote = document.querySelector('#start-hidden');
  const live = document.querySelector('#start-live');
  let done = new Set();

  // 완료한 작업에는 행 안에 아이콘과 ‘완료’를 표시합니다. 별도의 행 상태는 추가하지 않습니다.
  const row = (task) => (done.has(task.id)
    ? {id: task.id, text: task.text, supporting: '완료', icon: 'check_circle'}
    : {id: task.id, text: task.text, supporting: task.time, icon: 'radio_button_unchecked'});
  const draw = () => {
    const n = done.size;
    const all = n === TASKS.length;
    list.setItems({items: TASKS.map(row), options: {hasMore: false}});
    bar.setAttribute('value', String(Math.round((n / TASKS.length) * 100)));
    bar.setAttribute('value-text', `${n} / ${TASKS.length} 개 작업`);
    if (all) bar.setAttribute('status', 'success'); else bar.removeAttribute('status');
    count.textContent = `${n} / ${TASKS.length}`;
    lead.textContent = all ? '준비가 끝났습니다. 이제 사이트를 사용할 수 있습니다. 다음 로그인부터 이 목록은 표시되지 않습니다.' : '다섯 가지 작업을 완료하면 사이트를 운영할 수 있습니다. 순서는 자유입니다..';
    card.hidden = false;
    hiddenNote.hidden = true;
  };
  const show = (state) => {
    done = new Set(state === 'none' ? [] : state === 'all' ? TASKS.map((task) => task.id) : ['theme', 'logo', 'page']);
    draw();
  };

  // 실제 제품에서는 행을 눌러 작업을 열고 서버가 완료를 확인합니다. 이 예제에서는 누르는 즉시 완료 처리합니다.
  list.addEventListener('sf-list-open', (event) => {
    const task = TASKS.find((item) => item.id === event.detail?.id);
    if (!task || done.has(task.id)) return;
    done.add(task.id);
    draw();
    live.textContent = done.size === TASKS.length ? '모든 것이 준비되어 있습니다 - 웹사이트가 작동합니다.' : `완료: ${task.text}. ${done.size} / ${TASKS.length}`;
  });
  document.querySelector('#start-hide').addEventListener('click', () => {
    card.hidden = true;
    hiddenNote.hidden = false;
    hiddenNote.focus();
    live.textContent = '숨겨진 목록';
  });
  document.querySelector('#start-state').addEventListener('sf-button-group-change', (event) => show(event.detail?.value ?? 'some'));
  show('some');
})();
