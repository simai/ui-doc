const tile = (label, value, unit = '') => `<sf-tile-metric label="${label}" value="${value}"${unit ? ` unit="${unit}"` : ''}></sf-tile-metric>`;
const PRESETS = [
  {id: 'today', label: '오늘', relative: 'today'},
  {id: 'yesterday', label: '어제', relative: 'yesterday'},
  {id: 'last-7-days', label: '7일', relative: 'last-7-days'},
  {id: 'last-30-days', label: '30일', relative: 'last-30-days'},
  {id: 'this-month', label: '이번 달', relative: 'this-month'},
  {id: 'last-month', label: '지난달', relative: 'last-month'}];
Promise.all(['sf-input-date', 'sf-segmented'].map((t) => customElements.whenDefined(t))).then(() => {
  const period = document.getElementById('period');
  period.presets = PRESETS;
  const report = document.getElementById('report');
  const draw = (days) => {
    const orders = days * 31;
    report.innerHTML = tile('주문', orders) + tile('매출', orders * 4380, '₽') + tile('평균 체크', 4380, '₽');
  };
  period.addEventListener('sf-input-date-change', (event) => {
    const {start, end} = event.detail ?? {};
    const days = start && end ? Math.max(1, Math.round((new Date(end) - new Date(start)) / 864e5) + 1) : 7;
    period.removeAttribute('invalid');
    if (days > 366) {
      period.setAttribute('error-message', '최대 1년까지 선택할 수 있습니다. 2년 분량은 ‘요약’에서 확인하세요’.');
      period.setAttribute('invalid', '');
      return;
    }
    draw(days);
  });
  draw(7);
});
