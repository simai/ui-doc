// Um aplicação que vive nesta página: os blocos são dados nas palavras da pessoa,
// e o elemento apenas diz o que a pessoa escolheu.
const library = document.getElementById('mail-library-overview');
const status = document.getElementById('mail-library-overview-status');
const header = {family: 'header', title: 'Cabeçalho', current: 'header-logo', items: [
  {type: 'header-logo', title: 'Logo', purpose: 'Logotipo centralizado', icon: 'image'},
  {type: 'header-band', title: 'Faixa', purpose: 'Faixa colorida com logotipo', icon: 'view_carousel'},
]};
library.groups = [{id: 'basics', title: 'Base.'}, {id: 'commerce', title: 'Produtos'}];
library.items = [
  {type: 'heading', title: 'Título', purpose: 'A principal ideia do e-mail.', icon: 'title', group: 'basics'},
  {type: 'text', title: 'Texto', purpose: 'Um ou dois parágrafos', icon: 'notes', group: 'basics'},
  {type: 'price', title: 'Preço', purpose: 'Preço e preço antigo', icon: 'sell', group: 'commerce'},
];
library.places = [header];
library.addEventListener('sf-mail-library-add', (event) => {
  status.textContent = `Bloco adicionado: ${event.detail.type}`;
});
library.addEventListener('sf-mail-library-replace', (event) => {
  library.places = [{...header, current: event.detail.type}];
  status.textContent = `Cabeçalho: ${event.detail.type}`;
});
