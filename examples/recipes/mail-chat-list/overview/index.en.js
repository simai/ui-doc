const at = (daysAgo, h, m) => { const d = new Date(); d.setDate(d.getDate() - daysAgo); d.setHours(h, m, 0, 0); return d.toISOString(); };
const MAIL = [
  {id: 'm1', text: 'News SIMAI', supporting: 'New version available SIMAI Framework', avatar: {icon: 'campaign', shape: 'square'}, pinned: true, date: at(0, 8, 0)},
  {id: 'm2', text: 'Anna Belova', supporting: 'December supply agreement — I’ll send it after lunch', avatar: {text: 'AB'}, count: 3, date: at(0, 11, 20)},
  {id: 'm3', text: 'Assistant Pro', supporting: 'Request needs a reply No. 4417', avatar: {icon: 'smart_toy'}, badge: {text: 'Waiting', tone: 'warning'}, date: at(0, 9, 5)},
  {id: 'm4', text: 'Pyotr Gavrilov', supporting: 'Annual report: latest spreadsheet', avatar: {text: 'PG'}, count: 1, date: at(1, 18, 40)},
  {id: 'm5', text: 'Aquabur LLC', supporting: 'Invoice No. 1182 for November', avatar: {text: 'AB', shape: 'square'}, date: at(1, 10, 15)},
  {id: 'm6', text: 'Maria Kuznetsova', supporting: 'Photos from the site, 12 files', avatar: {text: 'MK'}, date: at(3, 16, 2)}];
const OLDER = [
  {id: 'o1', text: 'Delivery service', supporting: 'Order No. 10231 delivered', avatar: {icon: 'local_shipping', shape: 'square'}, date: at(7, 12, 0)},
  {id: 'o2', text: 'Irina Sedova', supporting: 'Meeting moved to Thursday', avatar: {text: 'IS'}, date: at(8, 9, 30)},
  {id: 'o3', text: 'Larena', supporting: 'Backup ready', avatar: {icon: 'backup', shape: 'square'}, date: at(8, 3, 0)},
  {id: 'o4', text: 'Oleg Mironov', supporting: 'Installation estimate', avatar: {text: 'OM'}, date: at(9, 14, 45)}];
const ACTIONS = [{id: 'read', text: 'Read', icon: 'drafts'}, {id: 'archive', text: 'Archive', icon: 'archive'}, {id: 'delete', text: 'Delete', icon: 'delete', destructive: true}];
const THREAD = [
  {id: 'f1', author: 'anna', 'author-name': 'Anna Belova', text: 'Hello! The December supply agreement is almost ready.'},
  {id: 'f2', author: 'me', own: true, text: 'Thanks. Is the quantity the same — 40 pumps?'},
  {id: 'f3', author: 'anna', 'author-name': 'Anna Belova', text: 'Yes, plus 12 filters. I’ll send it after lunch.'}];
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
