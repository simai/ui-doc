(async () => {
  await customElements.whenDefined('sf-steps');
  document.querySelectorAll('[data-demo="density-steps"]').forEach((steps) => {
    steps.items = [
      {label: '注文受付済み', text: '11月12日 10:14'},
      {label: '梱包完了', text: '11月12日 15:40'},
      {label: '配送業者に引き渡し済み', text: '11月15日予定'},
      {label: '受取済み'},
    ];
  });
})();
