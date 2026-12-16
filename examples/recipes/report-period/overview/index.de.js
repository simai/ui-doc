const tile = (label, value, unit = '') => `<sf-tile-metric label="${label}" value="${value}"${unit ? ` unit="${unit}"` : ''}></sf-tile-metric>`;
const PRESETS = [
  {id: 'today', label: 'Heute', relative: 'today'},
  {id: 'yesterday', label: 'Gestern', relative: 'yesterday'},
  {id: 'last-7-days', label: '7 Tage', relative: 'last-7-days'},
  {id: 'last-30-days', label: '30 Tage', relative: 'last-30-days'},
  {id: 'this-month', label: 'Dieser Monat', relative: 'this-month'},
  {id: 'last-month', label: 'Vormonat', relative: 'last-month'}];
Promise.all(['sf-input-date', 'sf-segmented'].map((t) => customElements.whenDefined(t))).then(() => {
  const period = document.getElementById('period');
  period.presets = PRESETS;
  const report = document.getElementById('report');
  const draw = (days) => {
    const orders = days * 31;
    report.innerHTML = tile('Bestellungen', orders) + tile('Umsatz', (orders * 4380 / 100).toFixed(2), '€') + tile('Durchschnittlicher Bestellwert', 43.8, '€');
  };
  period.addEventListener('sf-input-date-change', (event) => {
    const {start, end} = event.detail ?? {};
    const days = start && end ? Math.max(1, Math.round((new Date(end) - new Date(start)) / 864e5) + 1) : 7;
    period.removeAttribute('invalid');
    if (days > 366) {
      period.setAttribute('error-message', 'Wählen Sie höchstens ein Jahr. Der Bericht über zwei Jahre steht unter „Übersicht“.');
      period.setAttribute('invalid', '');
      return;
    }
    draw(days);
  });
  draw(7);
});
