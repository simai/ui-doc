(async () => {
  // Maintenance starts November 16 at 02:00 Moscow time. Mark as read hides the bar for a day,
  // but never beyond one hour before maintenance. In that last hour it can’t be dismissed.
  const HOUR = 3600000;
  const start = Date.parse('2026-11-16T02:00:00+03:00');
  const first = Date.parse('2026-11-14T10:00:00+03:00');
  const work = {id: 'work', level: 'info', source: 'SIMAI', time: '2026-11-13T12:00:00+03:00',
    text: 'Scheduled maintenance: the dashboard will be unavailable November 16 from 02:00 to 03:00 Moscow time.'};
  await Promise.all(['sf-alert-bar', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const bar = document.querySelector('#work-bar');
  const note = document.querySelector('#work-note');
  let now = first;
  let hiddenUntil = 0;
  const render = () => {
    const soon = now >= start - HOUR;
    const visible = soon || now >= hiddenUntil;
    bar.items = visible ? [soon ? work : {...work, acknowledge: {label: 'Mark as read'}}] : [];
    note.textContent = visible
      ? (soon ? 'Maintenance starts in less than an hour. The notice will stay until work ends.' : 'This notice appears on every dashboard page.')
      : 'Notice hidden until ' + new Date(hiddenUntil).toLocaleString('en-US', {day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Moscow'}) + '.';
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
