const at = (daysAgo, h, m) => { const d = new Date(); d.setDate(d.getDate() - daysAgo); d.setHours(h, m, 0, 0); return d.toISOString(); };
const MAIL = [
  {id: 'm1', text: 'Notizie SIMAI', supporting: 'Nuova versione disponibile SIMAI Framework', avatar: {icon: 'campaign', shape: 'square'}, pinned: true, date: at(0, 8, 0)},
  {id: 'm2', text: 'Anna Belli', supporting: 'Accordo di fornitura di dicembre — Lo manderò dopo pranzo', avatar: {text: 'AB'}, count: 3, date: at(0, 11, 20)},
  {id: 'm3', text: 'Assistente Pro', supporting: 'Richiesta ha bisogno di una risposta No. 4417', avatar: {icon: 'smart_toy'}, badge: {text: 'Aspettando', tone: 'warning'}, date: at(0, 9, 5)},
  {id: 'm4', text: 'Pietro Greco', supporting: 'Rapporto annuale: ultimo foglio di calcolo', avatar: {text: 'PG'}, count: 1, date: at(1, 18, 40)},
  {id: 'm5', text: 'Aquabur Srl', supporting: 'Fattura n. 1182 per novembre', avatar: {text: 'AB', shape: 'square'}, date: at(1, 10, 15)},
  {id: 'm6', text: 'Maria Moretti', supporting: 'Foto dal sito, 12 file', avatar: {text: 'MK'}, date: at(3, 16, 2)}];
const OLDER = [
  {id: 'o1', text: 'Servizio di consegna', supporting: 'Ordine n. 10231 consegnato', avatar: {icon: 'local_shipping', shape: 'square'}, date: at(7, 12, 0)},
  {id: 'o2', text: 'Irene Serra', supporting: 'Incontro spostato a giovedì', avatar: {text: 'È'}, date: at(8, 9, 30)},
  {id: 'o3', text: 'Larena', supporting: 'Backup pronto', avatar: {icon: 'backup', shape: 'square'}, date: at(8, 3, 0)},
  {id: 'o4', text: 'Luca Marino', supporting: 'Stima dell’installazione', avatar: {text: 'OM'}, date: at(9, 14, 45)}];
const ACTIONS = [{id: 'read', text: 'Leggi', icon: 'drafts'}, {id: 'archive', text: 'Archivio', icon: 'archive'}, {id: 'delete', text: 'Elimina', icon: 'delete', destructive: true}];
const THREAD = [
  {id: 'f1', author: 'anna', 'author-name': 'Anna Belli', text: 'L’accordo di fornitura di dicembre è quasi pronto.'},
  {id: 'f2', author: 'me', own: true, text: 'Grazie. È la quantità stessa — 40 pompe?'},
  {id: 'f3', author: 'anna', 'author-name': 'Anna Belli', text: 'Sì, più 12 filtri. Lo manderò dopo pranzo.'}];
Promise.all(['sf-list', 'sf-list-feed'].map((t) => customElements.whenDefined(t))).then(() => {
  const inbox = document.getElementById('inbox');
  let rows = MAIL.slice(), more = true;
  const draw = () => { inbox.items = rows; inbox.actions = ACTIONS; inbox.toggleAttribute('has-more', more); };
  draw();
  document.getElementById('mail-thread').items = THREAD;
  inbox.addEventListener('sf-list-open', (event) => {
    const id = event.detail.id;
    inbox.setAttribute('selected', id);
    rows = rows.map((row) => { if (row.id !== id) return row; const {count, ...rest} = row; return rest; });
    draw();
    document.getElementById('mail-subject').textContent = rows.find((row) => row.id === id)?.supporting ?? '';
  });
  inbox.addEventListener('sf-list-load-more', () => {
    if (!more) return;
    more = false;
    setTimeout(() => { rows = rows.concat(OLDER); draw(); }, 600);
  });
});
