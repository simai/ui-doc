(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#state-more').items = [
    {id: '1', icon: 'newspaper', text: 'تخفيضات الخريف: خصم يصل إلى 30 %', supporting: 'منشور · 14 نوفمبر'},
    {id: '2', icon: 'newspaper', text: 'شاي أولونغ جديد من فوجيان', supporting: 'مسودة · 13 نوفمبر'},
  ];
})();
