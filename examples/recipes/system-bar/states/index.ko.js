(async () => {
  const disk = {id: 'disk', level: 'error', text: '디스크 사용률 98 %: 사이트에서 파일과 데이터베이스를 더 이상 저장할 수 없습니다.', source: '서버', action: {label: '공간 확보', href: '#disk'}};
  const licence = {id: 'licence', level: 'warning', text: 'SIMAI Pro 라이선스가 11월 30일 만료됩니다.', source: '라이선스', action: {label: '갱신', href: '#licence'}, acknowledge: {label: '읽음'}};
  const trial = {id: 'trial', level: 'info', text: '체험 기간이 9일 남았습니다.', source: '요금제', acknowledge: {label: '읽음'}};
  const site = {id: 'site', level: 'info', text: 'C 02:00 까지 03:00 WEB 업데이트 : 주문 후에 수신 03:00.'};
  await customElements.whenDefined('sf-alert-bar');
  const put = (id, items) => {
    const bar = document.querySelector(id);
    bar.items = items;
    bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
  };
  put('#st-error', [disk]);
  put('#st-warning', [licence]);
  put('#st-many', [disk, licence, trial]);
  put('#st-site', [site]);
})();
