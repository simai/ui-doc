(async () => {
  await customElements.whenDefined('sf-alert-bar');
  document.querySelectorAll('[data-demo="density-bar"]').forEach((bar) => {
    bar.items = [
      {id: 'licence', level: 'warning', text: 'SIMAI Pro 许可证将于 11 月 30 日到期。', action: {label: '续期', href: '#licence'}, acknowledge: {label: '已读'}},
      {id: 'trial', level: 'info', text: '试用期还剩 9 天。', acknowledge: {label: '已读'}},
    ];
    bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
  });
})();
