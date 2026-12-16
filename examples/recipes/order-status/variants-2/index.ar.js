(async () => {
  await customElements.whenDefined('sf-steps');
  document.querySelector('#request-steps').items = [
    {label: 'قُدّمت', text: '10 نوفمبر'},
    {label: 'وافق عليها المدير', text: '11 نوفمبر'},
    {label: 'الموارد البشرية', text: 'قيد المراجعة'},
    {label: 'القرار'},
  ];
})();
