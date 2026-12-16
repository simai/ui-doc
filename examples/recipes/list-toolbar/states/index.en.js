(async () => {
  await customElements.whenDefined('sf-button');
  document.querySelector('#many-views').menu = [
    'All products', 'My drafts', 'Out of stock', 'November discounts', 'New arrivals', 'Priced above 2,000 RUB', 'No photo', 'No description', 'Teapots and teaware',
  ].map((text, index) => ({id: 'v' + index, text}));
})();
