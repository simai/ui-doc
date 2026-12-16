const tile = (label, value, unit = '') => `<sf-tile-metric label="${label}" value="${value}"${unit ? ` unit="${unit}"` : ''}></sf-tile-metric>`;
const PRESETS = [
  {id: 'today', label: '今日', relative: 'today'},
  {id: 'yesterday', label: '昨日', relative: 'yesterday'},
  {id: 'last-7-days', label: '過去7日間', relative: 'last-7-days'},
  {id: 'last-30-days', label: '過去30日間', relative: 'last-30-days'},
  {id: 'this-month', label: '今月', relative: 'this-month'},
  {id: 'last-month', label: '先月', relative: 'last-month'}];
Promise.all(['sf-input-date', 'sf-segmented'].map((t) => customElements.whenDefined(t))).then(() => {
  const period = document.getElementById('period');
  period.presets = PRESETS;
  const report = document.getElementById('report');
  const draw = (days) => {
    const orders = days * 31;
    report.innerHTML = tile('注文', orders) + tile('収益', orders * 4380, '円') + tile('平均注文額', 4380, '円');
  };
  period.addEventListener('sf-input-date-change', (event) => {
    const {start, end} = event.detail ?? {};
    const days = start && end ? Math.max(1, Math.round((new Date(end) - new Date(start)) / 864e5) + 1) : 7;
    period.removeAttribute('invalid');
    if (days > 366) {
      period.setAttribute('error-message', '指定できるのは1年以内です。2年分のレポートは「概要」で確認してください。');
      period.setAttribute('invalid', '');
      return;
    }
    draw(days);
  });
  draw(7);
});
