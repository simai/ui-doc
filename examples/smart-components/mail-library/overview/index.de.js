// A host that lives on this page: the blocks are data in the person's words,
// and the element only says what the person chose.
const library = document.getElementById('mail-library-overview');
const status = document.getElementById('mail-library-overview-status');
const header = {family: 'header', title: 'Kopfbereich', current: 'header-logo', items: [
  {type: 'header-logo', title: 'Logo', purpose: 'Zentriertes Logo', icon: 'image'},
  {type: 'header-band', title: 'Balken', purpose: 'Farbiger Balken mit Logo', icon: 'view_carousel'},
]};
library.groups = [{id: 'basics', title: 'Grundelemente'}, {id: 'commerce', title: 'Produkte'}];
library.items = [
  {type: 'heading', title: 'Überschrift', purpose: 'Kernaussage der E-Mail', icon: 'title', group: 'basics'},
  {type: 'text', title: 'Text', purpose: 'Ein oder zwei Absätze', icon: 'notes', group: 'basics'},
  {type: 'price', title: 'Preis', purpose: 'Aktueller und früherer Preis', icon: 'sell', group: 'commerce'},
];
library.places = [header];
library.addEventListener('sf-mail-library-add', (event) => {
  status.textContent = `Block hinzugefügt: ${event.detail.type}`;
});
library.addEventListener('sf-mail-library-replace', (event) => {
  library.places = [{...header, current: event.detail.type}];
  status.textContent = `Kopfbereich: ${event.detail.type}`;
});
