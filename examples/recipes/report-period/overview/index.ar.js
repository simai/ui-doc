const tile = (label, value, unit = '') => `<sf-tile-metric label="${label}" value="${value}"${unit ? ` unit="${unit}"` : ''}></sf-tile-metric>`;
const PRESETS = [
  {id: 'today', label: 'اليوم', relative: 'today'},
  {id: 'yesterday', label: 'أمس', relative: 'yesterday'},
  {id: 'last-7-days', label: '7 أيام', relative: 'last-7-days'},
  {id: 'last-30-days', label: '30 أيام', relative: 'last-30-days'},
  {id: 'this-month', label: 'هذا الشهر', relative: 'this-month'},
  {id: 'last-month', label: 'الشهر الماضي', relative: 'last-month'}];
Promise.all(['sf-input-date', 'sf-segmented'].map((t) => customElements.whenDefined(t))).then(() => {
  const period = document.getElementById('period');
  period.presets = PRESETS;
  const report = document.getElementById('report');
  const draw = (days) => {
    const orders = days * 31;
    report.innerHTML = tile('الطلبات', orders) + tile('الإيرادات', orders * 4380, 'ر.س.') + tile('متوسط قيمة الطلب', 4380, 'ر.س.');
  };
  period.addEventListener('sf-input-date-change', (event) => {
    const {start, end} = event.detail ?? {};
    const days = start && end ? Math.max(1, Math.round((new Date(end) - new Date(start)) / 864e5) + 1) : 7;
    period.removeAttribute('invalid');
    if (days > 366) {
      period.setAttribute('error-message', 'سنة واحدة كحد أقصى. اعرض تقرير العامين في قسم «الملخص».');
      period.setAttribute('invalid', '');
      return;
    }
    draw(days);
  });
  draw(7);
});
