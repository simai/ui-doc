// La pagina fornisce i blocchi con le etichette dell’utente. Il componente comunica il blocco selezionato.
const library = document.getElementById('mail-library-overview');
const status = document.getElementById('mail-library-overview-status');
const header = {family: 'header', title: 'Intestazione', current: 'header-logo', items: [
  {type: 'header-logo', title: 'Logo', purpose: 'Logo centrato', icon: 'image'},
  {type: 'header-band', title: 'Banner', purpose: 'Fascia colorata con logo', icon: 'view_carousel'},
]};
library.groups = [{id: 'basics', title: 'Base'}, {id: 'commerce', title: 'Prodotti'}];
library.items = [
  {type: 'heading', title: 'Titolo', purpose: 'Messaggio principale dell’email', icon: 'title', group: 'basics'},
  {type: 'text', title: 'Testo', purpose: 'Uno o due paragrafi', icon: 'notes', group: 'basics'},
  {type: 'price', title: 'Prezzo', purpose: 'Prezzo attuale e precedente', icon: 'sell', group: 'commerce'},
];
library.places = [header];
library.addEventListener('sf-mail-library-add', (event) => {
  status.textContent = `Blocco aggiunto: ${event.detail.type}`;
});
library.addEventListener('sf-mail-library-replace', (event) => {
  library.places = [{...header, current: event.detail.type}];
  status.textContent = `Intestazione: ${event.detail.type}`;
});
