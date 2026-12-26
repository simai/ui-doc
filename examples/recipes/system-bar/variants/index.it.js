(async () => {
  // La manutenzione inizia il 16 novembre alle 02:00, ora di Roma. «Segna come letto» nasconde la
  // barra per un giorno, al massimo fino a un’ora prima dell’inizio. Nell’ultima ora non è possibile
  // chiuderla.
  const HOUR = 3600000;
  const start = Date.parse('2026-11-16T02:00:00+01:00');
  const first = Date.parse('2026-11-14T10:00:00+01:00');
  const work = {id: 'work', level: 'info', source: 'SIMAI', time: '2026-11-13T12:00:00+01:00',
    text: 'Manutenzione programmata: il pannello non sarà disponibile il 16 novembre dalle 02:00 alle 03:00 ora di Roma.'};
  await Promise.all(['sf-alert-bar', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const bar = document.querySelector('#work-bar');
  const note = document.querySelector('#work-note');
  let now = first;
  let hiddenUntil = 0;
  const render = () => {
    const soon = now >= start - HOUR;
    const visible = soon || now >= hiddenUntil;
    bar.items = visible ? [soon ? work : {...work, acknowledge: {label: 'Contrassegna come letto'}}] : [];
    note.textContent = visible
      ? (soon ? 'La manutenzione inizia in meno di un’ora. L’avviso rimarrà fino alla fine del lavoro.' : 'Questo avviso viene visualizzato in ogni pagina della dashboard.')
      : 'Nota nascosta fino a ' + new Date(hiddenUntil).toLocaleString('it-IT', {day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Rome'}) + '.';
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
