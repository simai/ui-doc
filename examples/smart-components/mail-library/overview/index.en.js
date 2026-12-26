// A host that lives on this page: the blocks are data in the person's words,
// and the element only says what the person chose.
const library = document.getElementById('mail-library-overview');
const status = document.getElementById('mail-library-overview-status');
const header = {family: 'header', title: 'Header', current: 'header-logo', items: [
  {type: 'header-logo', title: 'Logo', purpose: 'Centered logo', icon: 'image'},
  {type: 'header-band', title: 'Banner', purpose: 'Colored banner with a logo', icon: 'view_carousel'},
]};
library.groups = [{id: 'basics', title: 'Base'}, {id: 'commerce', title: 'Products'}];
library.items = [
  {type: 'heading', title: 'Heading', purpose: 'The main message of the email', icon: 'title', group: 'basics'},
  {type: 'text', title: 'Text', purpose: 'A paragraph or two', icon: 'notes', group: 'basics'},
  {type: 'price', title: 'Price', purpose: 'Current and previous price', icon: 'sell', group: 'commerce'},
];
library.places = [header];
library.addEventListener('sf-mail-library-add', (event) => {
  status.textContent = `Block added: ${event.detail.type}`;
});
library.addEventListener('sf-mail-library-replace', (event) => {
  library.places = [{...header, current: event.detail.type}];
  status.textContent = `Header: ${event.detail.type}`;
});
