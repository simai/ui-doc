(async () => {
  await customElements.whenDefined('sf-alert-bar');
  document.querySelectorAll('[data-demo="density-bar"]').forEach((bar) => {
    bar.items = [
      {id: 'licence', level: 'warning', text: 'SIMAI Pro 라이선스가 11월 30일 만료됩니다.', action: {label: '갱신', href: '#licence'}, acknowledge: {label: '읽음'}},
      {id: 'trial', level: 'info', text: '체험 기간이 9일 남았습니다.', acknowledge: {label: '읽음'}},
    ];
    bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
  });
})();
