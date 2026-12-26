// La page fournit les blocs avec les libellés de l’utilisateur. Le composant signale le bloc choisi.
const library = document.getElementById('mail-library-overview');
const status = document.getElementById('mail-library-overview-status');
const header = {family: 'header', title: 'En-tête', current: 'header-logo', items: [
  {type: 'header-logo', title: 'Logo', purpose: 'Logo centré', icon: 'image'},
  {type: 'header-band', title: 'Bandeau', purpose: 'Bandeau coloré avec logo', icon: 'view_carousel'},
]};
library.groups = [{id: 'basics', title: 'Base'}, {id: 'commerce', title: 'Produits'}];
library.items = [
  {type: 'heading', title: 'Titre', purpose: 'Message principal du courriel', icon: 'title', group: 'basics'},
  {type: 'text', title: 'Texte', purpose: 'Un ou deux paragraphes', icon: 'notes', group: 'basics'},
  {type: 'price', title: 'Prix', purpose: 'Prix et ancien prix', icon: 'sell', group: 'commerce'},
];
library.places = [header];
library.addEventListener('sf-mail-library-add', (event) => {
  status.textContent = `Bloc ajouté: ${event.detail.type}`;
});
library.addEventListener('sf-mail-library-replace', (event) => {
  library.places = [{...header, current: event.detail.type}];
  status.textContent = `En-tête: ${event.detail.type}`;
});
