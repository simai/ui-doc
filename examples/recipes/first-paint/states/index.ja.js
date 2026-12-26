(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#state-more').items = [
    {id: '1', icon: 'newspaper', text: '秋の売り上げ:割引 30 %', supporting: '公開されました · 14 11月'},
    {id: '2', icon: 'newspaper', text: '福建産の新茶ウーロン', supporting: '下書き · 13 11月'},
  ];
})();
