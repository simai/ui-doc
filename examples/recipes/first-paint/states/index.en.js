(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#state-more').items = [
    {id: '1', icon: 'newspaper', text: 'Fall sale: save up to 30%', supporting: 'Published · November 14'},
    {id: '2', icon: 'newspaper', text: 'New oolongs from Fujian', supporting: 'Draft · November 13'},
  ];
})();
