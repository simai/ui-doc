(async () => {
  const messages = {
    disk: {id: 'disk', level: 'error', text: '디스크 사용률 98 %: 사이트에서 파일과 데이터베이스를 더 이상 저장할 수 없습니다.', source: '서버', time: '2026-11-14T08:58:00+03:00', action: {label: '공간 확보', href: '#disk'}},
    down: {id: 'down', level: 'error', text: 'shop.example.ru 더 이상 대답하지 않는다. 12 분.', source: '사이트 shop.example.ru', time: '2026-11-14T08:48:00+03:00', action: {label: '사이트 열기', href: '#site'}},
    licence: {id: 'licence', level: 'warning', text: 'SIMAI Pro 라이선스가 11월 30일 만료됩니다. 이후에는 업데이트를 받을 수 없습니다.', source: '라이선스', time: '2026-11-14T07:00:00+03:00', action: {label: '갱신', href: '#licence'}, acknowledge: {label: '읽음'}},
    trial: {id: 'trial', level: 'info', text: '체험 기간이 9일 남았습니다.', source: '요금제', time: '2026-11-14T06:00:00+03:00', action: {label: '요금을 선택하라', href: '#tariff'}, acknowledge: {label: '읽음'}},
  };
  const sets = {
    one: [messages.licence],
    many: [messages.licence, messages.disk, messages.down, messages.trial],
    error: [messages.disk],
    none: [],
  };
  await Promise.all(['sf-alert-bar', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const bar = document.querySelector('#bar-main');
  const seen = new Set();
  let current = 'many';
  const show = () => { bar.items = sets[current].filter((item) => !seen.has(item.id)); };
  bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
  bar.addEventListener('sf-alert-bar-acknowledge', (event) => { seen.add(event.detail?.id); show(); });
  document.querySelector('#bar-state').addEventListener('sf-button-group-change', (event) => {
    current = event.detail?.value ?? current;
    seen.clear();
    show();
  });
  show();
})();
