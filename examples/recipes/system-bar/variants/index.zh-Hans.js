(async () => {
  // 维护将于莫斯科时间 11 月 16 日 02:00 开始。点击“已读”后可隐藏通知 24 小时，
  // 但最迟会在维护开始前一小时重新显示，届时不再提供“已读”按钮。
  const HOUR = 3600000;
  const start = Date.parse('2026-11-16T02:00:00+03:00');
  const first = Date.parse('2026-11-14T10:00:00+03:00');
  const work = {id: 'work', level: 'info', source: 'SIMAI', time: '2026-11-13T12:00:00+03:00',
    text: '莫斯科时间 11 月 16 日 02:00 至 03:00 计划维护，控制台将暂停使用。'};
  await Promise.all(['sf-alert-bar', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const bar = document.querySelector('#work-bar');
  const note = document.querySelector('#work-note');
  let now = first;
  let hiddenUntil = 0;
  const render = () => {
    const soon = now >= start - HOUR;
    const visible = soon || now >= hiddenUntil;
    bar.items = visible ? [soon ? work : {...work, acknowledge: {label: '已读'}}] : [];
    note.textContent = visible
      ? (soon ? '即将开始维护，通知栏将保留至维护结束。' : '通知栏显示在控制台的所有页面上。')
      : '通知栏将隐藏至' + new Date(hiddenUntil).toLocaleString('zh-CN', {day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Moscow'}) + '（莫斯科时间）。';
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
