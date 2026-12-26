(async () => {
  // Début de la maintenance 16 à 02:00 (heure de Moscou). « Marquer comme lu » masque le bandeau pendant une journée,
  // sans dépasser l’heure précédant la maintenance ; à partir de ce moment, le bandeau reste affiché sans « Marquer comme lu ».
  const HOUR = 3600000;
  const start = Date.parse('2026-11-16T02:00:00+03:00');
  const first = Date.parse('2026-11-14T10:00:00+03:00');
  const work = {id: 'work', level: 'info', source: 'SIMAI', time: '2026-11-13T12:00:00+03:00',
    text: '16 Novembre avec 02:00 jusqu’à 03:00 Moscou : travaux prévus : la dalle sera indisponible..'};
  await Promise.all(['sf-alert-bar', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const bar = document.querySelector('#work-bar');
  const note = document.querySelector('#work-note');
  let now = first;
  let hiddenUntil = 0;
  const render = () => {
    const soon = now >= start - HOUR;
    const visible = soon || now >= hiddenUntil;
    bar.items = visible ? [soon ? work : {...work, acknowledge: {label: 'Lu.'}}] : [];
    note.textContent = visible
      ? (soon ? 'L’entretien commence dans moins d’une heure. L’avis restera jusqu’à la fin du travail.' : 'Cette notice apparaît sur chaque page du tableau de bord.')
      : 'Caché jusqu’à ' + new Date(hiddenUntil).toLocaleString('fr-FR', {day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Moscow'}) + '.';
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
