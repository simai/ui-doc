const tile = (label, value, unit = '') => `<sf-tile-metric label="${label}" value="${value}"${unit ? ` unit="${unit}"` : ''}></sf-tile-metric>`;
const PRESETS = [
  {id: 'today', label: 'Oggi', relative: 'today'},
  {id: 'yesterday', label: 'Ieri', relative: 'yesterday'},
  {id: 'last-7-days', label: '7 giorni', relative: 'last-7-days'},
  {id: 'last-30-days', label: '30 giorni', relative: 'last-30-days'},
  {id: 'this-month', label: 'Questo mese', relative: 'this-month'},
  {id: 'last-month', label: 'Mese scorso', relative: 'last-month'}];
Promise.all(['sf-input-date', 'sf-segmented'].map((t) => customElements.whenDefined(t))).then(() => {
  const period = document.getElementById('period');
  period.presets = PRESETS;
  const report = document.getElementById('report');
  const draw = (days) => {
    const orders = days * 31;
    report.innerHTML = tile('Ordini', orders) + tile('Entrate', orders * 4380, 'EUR') + tile('Valore medio dell’ordine', 4380, 'EUR');
  };
  period.addEventListener('sf-input-date-change', (event) => {
    const {start, end} = event.detail ?? {};
    const days = start && end ? Math.max(1, Math.round((new Date(end) - new Date(start)) / 864e5) + 1) : 7;
    period.removeAttribute('invalid');
    if (days > 366) {
      period.setAttribute('error-message', 'Selezionare fino a un anno. Per una relazione di due anni, aprire Riepilogo.');
      period.setAttribute('invalid', '');
      return;
    }
    draw(days);
  });
  draw(7);
});
