const at = (daysAgo, h, m) => { const d = new Date(); d.setDate(d.getDate() - daysAgo); d.setHours(h, m, 0, 0); return d.toISOString(); };
const MANY = [
  {id: 'm1', text: 'Notizie SIMAI', supporting: 'Nuova versione disponibile SIMAI Framework', avatar: {icon: 'campaign', shape: 'square'}, pinned: true, date: at(0, 8, 0)},
  {id: 'm2', text: 'Anna Belli', supporting: 'Accordo di fornitura di dicembre', avatar: {text: 'AB'}, count: 3, date: at(0, 11, 20)},
  {id: 'm3', text: 'Assistente Pro', supporting: 'Richiesta ha bisogno di una risposta No. 4417', avatar: {icon: 'smart_toy'}, badge: {text: 'Aspettando', tone: 'warning'}, date: at(0, 9, 5)},
  {id: 'm4', text: 'Pietro Greco', supporting: 'Relazione annuale', avatar: {text: 'PG'}, count: 1, date: at(1, 18, 40)},
  {id: 'o2', text: 'Irene Serra', supporting: 'Incontro spostato a giovedì', avatar: {text: 'È'}, date: at(8, 9, 30)}];
customElements.whenDefined('sf-list').then(() => {
  document.getElementById('empty-list').items = [];
  document.getElementById('many-list').items = MANY;
});
