(async () => {
  // 점검은 11월 16일 02:00(모스크바 시간)에 시작합니다. 읽음 처리하면 표시줄을 하루 동안 숨깁니다.
  // 점검 한 시간 전부터는 읽음 버튼 없이 표시줄을 항상 표시합니다.
  const HOUR = 3600000;
  const start = Date.parse('2026-11-16T02:00:00+03:00');
  const first = Date.parse('2026-11-14T10:00:00+03:00');
  const work = {id: 'work', level: 'info', source: 'SIMAI', time: '2026-11-13T12:00:00+03:00',
    text: '11월 16일 02:00~03:00(모스크바 시간)에는 정기 점검으로 제어판을 이용할 수 없습니다.'};
  await Promise.all(['sf-alert-bar', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const bar = document.querySelector('#work-bar');
  const note = document.querySelector('#work-note');
  let now = first;
  let hiddenUntil = 0;
  const render = () => {
    const soon = now >= start - HOUR;
    const visible = soon || now >= hiddenUntil;
    bar.items = visible ? [soon ? work : {...work, acknowledge: {label: '읽음'}}] : [];
    note.textContent = visible
      ? (soon ? '점검 시작까지 한 시간 미만: 작업이 끝날 때까지 배너를 표시합니다.' : '모든 페이지에서 볼 수 있는 패널.')
      : '배너를 숨기는 기간: ' + new Date(hiddenUntil).toLocaleString('ko-KR', {day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Moscow'}) + '.';
  };
  bar.addEventListener('sf-alert-bar-acknowledge', () => {
    hiddenUntil = Math.min(now + 24 * HOUR, start - HOUR);
    render();
  });
  document.querySelector('#work-clock').addEventListener('sf-button-group-change', (event) => {
    now = first + Number(event.detail?.value ?? 0) * HOUR;
    render();
  });
  render();
})();
