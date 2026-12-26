const at = (daysAgo, h, m) => { const d = new Date(); d.setDate(d.getDate() - daysAgo); d.setHours(h, m, 0, 0); return d.toISOString(); };
const MAIL = [
  {id: 'm1', text: 'SIMAI-Neuigkeiten', supporting: 'Eine neue Version von SIMAI Framework ist verfügbar', avatar: {icon: 'campaign', shape: 'square'}, pinned: true, date: at(0, 8, 0)},
  {id: 'm2', text: 'Anna Beyer', supporting: 'Liefervertrag für Dezember – kommt heute Nachmittag', avatar: {text: 'AB'}, count: 3, date: at(0, 11, 20)},
  {id: 'm3', text: 'Pro-Assistent', supporting: 'Antwort auf Anfrage Nr. 4417 erforderlich', avatar: {icon: 'smart_toy'}, badge: {text: 'Offen', tone: 'warning'}, date: at(0, 9, 5)},
  {id: 'm4', text: 'Peter Graf', supporting: 'Jahresbericht: neueste Version der Tabelle', avatar: {text: 'PG'}, count: 1, date: at(1, 18, 40)},
  {id: 'm5', text: 'Aquabau GmbH', supporting: 'Rechnung Nr. 1182 für November', avatar: {text: 'AG', shape: 'square'}, date: at(1, 10, 15)},
  {id: 'm6', text: 'Maria Koch', supporting: 'Fotos vom Einsatzort, 12 Dateien', avatar: {text: 'MK'}, date: at(3, 16, 2)}];
const OLDER = [
  {id: 'o1', text: 'Lieferdienst', supporting: 'Bestellung Nr. 10231 zugestellt', avatar: {icon: 'local_shipping', shape: 'square'}, date: at(7, 12, 0)},
  {id: 'o2', text: 'Iris Sommer', supporting: 'Besprechung auf Donnerstag verschoben', avatar: {text: 'IS'}, date: at(8, 9, 30)},
  {id: 'o3', text: 'Larena', supporting: 'Sicherung abgeschlossen', avatar: {icon: 'backup', shape: 'square'}, date: at(8, 3, 0)},
  {id: 'o4', text: 'Oliver Maier', supporting: 'Kostenvoranschlag für die Montage', avatar: {text: 'OM'}, date: at(9, 14, 45)}];
const ACTIONS = [{id: 'read', text: 'Als gelesen markieren', icon: 'drafts'}, {id: 'archive', text: 'Archivieren', icon: 'archive'}, {id: 'delete', text: 'Löschen', icon: 'delete', destructive: true}];
const THREAD = [
  {id: 'f1', author: 'anna', 'author-name': 'Anna Beyer', text: 'Guten Tag! Der Liefervertrag für Dezember ist fast fertig.'},
  {id: 'f2', author: 'me', own: true, text: 'Danke. Bleibt es bei 40 Pumpen?'},
  {id: 'f3', author: 'anna', 'author-name': 'Anna Beyer', text: 'Ja, plus 12 Filter. Ich schicke den Vertrag heute Nachmittag.'}];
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
