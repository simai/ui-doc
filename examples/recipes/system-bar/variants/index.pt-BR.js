(async () => {
  // A manutenção começa 16 de novembro às 02:00 horário de Brasília. Marcar como lido esconde a barra por um dia,
  // Mas nunca mais de uma hora antes da manutenção. Naquela última hora não pode ser demitido.
  const HOUR = 3600000;
  const start = Date.parse('2026-11-16T02:00:00+03:00');
  const first = Date.parse('2026-11-14T10:00:00+03:00');
  const work = {id: 'work', level: 'info', source: 'SIMAI', time: '2026-11-13T12:00:00+03:00',
    text: 'Manutenção programada: o painel de controle estará indisponível em 16 de novembro das 02:00 às 03:00 horário de Brasília.'};
  await Promise.all(['sf-alert-bar', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const bar = document.querySelector('#work-bar');
  const note = document.querySelector('#work-note');
  let now = first;
  let hiddenUntil = 0;
  const render = () => {
    const soon = now >= start - HOUR;
    const visible = soon || now >= hiddenUntil;
    bar.items = visible ? [soon ? work : {...work, acknowledge: {label: 'Marcar como lida'}}] : [];
    note.textContent = visible
      ? (soon ? 'A manutenção começa em menos de uma hora. O aviso permanecerá até o trabalho terminar.' : 'Este aviso aparece em todas as páginas do painel.')
      : 'Aviso oculto até ' + new Date(hiddenUntil).toLocaleString('pt-BR', {day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Brasília'}) + '.';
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
