(async () => {
  await customElements.whenDefined('sf-steps');
  document.querySelector('#request-steps').items = [
    {label: 'Submitted', text: 'November 10'},
    {label: 'Approved by manager', text: 'November 11'},
    {label: 'Human Resources', text: 'under review'},
    {label: 'Decision'},
  ];
})();
