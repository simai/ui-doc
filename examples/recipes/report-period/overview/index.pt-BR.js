const tile = (label, value, unit = '') => `<sf-tile-metric label="${label}" value="${value}"${unit ? ` unit="${unit}"` : ''}></sf-tile-metric>`;
const PRESETS = [
  {id: 'today', label: 'Hoje', relative: 'today'},
  {id: 'yesterday', label: 'Ontem Ontem', relative: 'yesterday'},
  {id: 'last-7-days', label: '7 dias', relative: 'last-7-days'},
  {id: 'last-30-days', label: '30 dias', relative: 'last-30-days'},
  {id: 'this-month', label: 'Este mês', relative: 'this-month'},
  {id: 'last-month', label: 'Mês passado', relative: 'last-month'}];
Promise.all(['sf-input-date', 'sf-segmented'].map((t) => customElements.whenDefined(t))).then(() => {
  const period = document.getElementById('period');
  period.presets = PRESETS;
  const report = document.getElementById('report');
  const draw = (days) => {
    const orders = days * 31;
    report.innerHTML = tile('Pedidos', orders) + tile('Receita', orders * 4380, 'BRL') + tile('Valor médio do pedido', 4380, 'BRL');
  };
  period.addEventListener('sf-input-date-change', (event) => {
    const {start, end} = event.detail ?? {};
    const days = start && end ? Math.max(1, Math.round((new Date(end) - new Date(start)) / 864e5) + 1) : 7;
    period.removeAttribute('invalid');
    if (days > 366) {
      period.setAttribute('error-message', 'Para um relatório de dois anos, abra Sumário.');
      period.setAttribute('invalid', '');
      return;
    }
    draw(days);
  });
  draw(7);
});
