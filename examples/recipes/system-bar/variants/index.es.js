(async () => {
  // El mantenimiento comienza el 16 de noviembre a las 02:00 (hora de Madrid). «Leído» oculta la barra durante un día como máximo.
  // Una hora antes del inicio vuelve a aparecer y ya no muestra el botón «Leído».
  const HOUR = 3600000;
  const start = Date.parse('2026-11-16T02:00:00+01:00');
  const first = Date.parse('2026-11-14T10:00:00+01:00');
  const work = {id: 'work', level: 'info', source: 'SIMAI', time: '2026-11-13T12:00:00+01:00',
    text: 'El 16 de noviembre, de las 02:00 a las 03:00 (hora de Madrid): mantenimiento programado. El panel no estará disponible durante ese intervalo.'};
  await Promise.all(['sf-alert-bar', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const bar = document.querySelector('#work-bar');
  const note = document.querySelector('#work-note');
  let now = first;
  let hiddenUntil = 0;
  const render = () => {
    const soon = now >= start - HOUR;
    const visible = soon || now >= hiddenUntil;
    bar.items = visible ? [soon ? work : {...work, acknowledge: {label: 'Leído'}}] : [];
    note.textContent = visible
      ? (soon ? 'Falta menos de una hora: la barra permanece visible hasta que termine el mantenimiento.' : 'La barra se muestra en todas las páginas del panel.')
      : 'Barra oculta hasta ' + new Date(hiddenUntil).toLocaleString('es-ES', {day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Madrid'}) + '.';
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
