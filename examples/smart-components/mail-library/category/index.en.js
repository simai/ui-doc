const library = document.getElementById('mail-library-category');
library.groups = [{id: 'basics', title: 'Base'}, {id: 'commerce', title: 'Products'}];
library.items = [
  {type: 'heading', title: 'Heading', purpose: 'The main message of the email', icon: 'title', group: 'basics'},
  {type: 'price', title: 'Price', purpose: 'Current and previous price', icon: 'sell', group: 'commerce'},
  {type: 'product', title: 'Product', purpose: 'Photo, name, and button', icon: 'shopping_bag', group: 'commerce'},
];
