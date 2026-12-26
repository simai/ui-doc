(async () => {
  // Wartung ab 16. November, 00:00 Uhr MEZ. „Gelesen“ blendet die Leiste bis zu einen Tag aus.
  // Eine Stunde vor Beginn bleibt sie dauerhaft sichtbar.
  const HOUR = 3600000;
  const start = Date.parse('2026-11-16T02:00:00+03:00');
  const first = Date.parse('2026-11-14T10:00:00+03:00');
  const work = {id: 'work', level: 'info', source: 'SIMAI', time: '2026-11-13T12:00:00+03:00',
    text: 'Wartung am 16. November von 00:00 bis 01:00 Uhr MEZ. Das Panel ist in dieser Zeit nicht verfügbar.'};
  await Promise.all(['sf-alert-bar', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const bar = document.querySelector('#work-bar');
  const note = document.querySelector('#work-note');
  let now = first;
  let hiddenUntil = 0;
  const render = () => {
    const soon = now >= start - HOUR;
    const visible = soon || now >= hiddenUntil;
    bar.items = visible ? [soon ? work : {...work, acknowledge: {label: 'Gelesen'}}] : [];
    note.textContent = visible
      ? (soon ? 'Wartung beginnt innerhalb einer Stunde. Die Leiste bleibt bis zum Ende sichtbar.' : 'Die Leiste ist auf allen Seiten des Panels sichtbar.')
      : 'Ausgeblendet bis ' + new Date(hiddenUntil).toLocaleString('de-DE', {day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Berlin'}) + '.';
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
