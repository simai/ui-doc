(async () => {
  // 11月16日午前2時より作業を開始します。「完了」の表示は1日分隠しますが、開始1時間前までではありません。開始1時間後からは「完了」の表示はなくなります。
  const HOUR = 3600000;
  const start = Date.parse('2026-11-16T02:00:00+03:00');
  const first = Date.parse('2026-11-14T10:00:00+03:00');
  const work = {id: 'work', level: 'info', source: 'SIMAI', time: '2026-11-13T12:00:00+03:00',
    text: '16 11月のC 02:00 まで 03:00 パネル:パネルは利用できない.'};
  await Promise.all(['sf-alert-bar', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const bar = document.querySelector('#work-bar');
  const note = document.querySelector('#work-note');
  let now = first;
  let hiddenUntil = 0;
  const render = () => {
    const soon = now >= start - HOUR;
    const visible = soon || now >= hiddenUntil;
    bar.items = visible ? [soon ? work : {...work, acknowledge: {label: '読む'}}] : [];
    note.textContent = visible
      ? (soon ? '仕事の始まりより1時間未満:ラインは終わりまで続く.' : 'パネルのすべてのページに表示されます。.')
      : '隠れ穴は、 ' + new Date(hiddenUntil).toLocaleString('ja-JP', {day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Moscow'}) + '.';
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
