(async () => {
  await customElements.whenDefined('sf-alert-bar');
  document.querySelectorAll('[data-demo="density-bar"]').forEach((bar) => {
    bar.items = [
      {id: 'licence', level: 'warning', text: 'ライセンス SIMAI Pro 終わる 30 11月.', action: {label: '延長', href: '#licence'}, acknowledge: {label: '読む'}},
      {id: 'trial', level: 'info', text: '試用期間:残り 9 日々.', acknowledge: {label: '読む'}},
    ];
    bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
  });
})();
