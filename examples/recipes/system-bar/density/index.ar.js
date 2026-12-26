(async () => {
  await customElements.whenDefined('sf-alert-bar');
  document.querySelectorAll('[data-demo="density-bar"]').forEach((bar) => {
    bar.items = [
      {id: 'licence', level: 'warning', text: 'الترخيص SIMAI Pro ينتهي 30 نوفمبر.', action: {label: 'تجديد', href: '#licence'}, acknowledge: {label: 'مقروء'}},
      {id: 'trial', level: 'info', text: 'الفترة التجريبية: المتبقي 9 أيام.', acknowledge: {label: 'مقروء'}},
    ];
    bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
  });
})();
