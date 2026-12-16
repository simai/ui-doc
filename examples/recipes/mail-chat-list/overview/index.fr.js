const at = (daysAgo, h, m) => { const d = new Date(); d.setDate(d.getDate() - daysAgo); d.setHours(h, m, 0, 0); return d.toISOString(); };
const MAIL = [
  {id: 'm1', text: 'Actualités SIMAI', supporting: 'Nouvelle version disponible SIMAI Framework', avatar: {icon: 'campaign', shape: 'square'}, pinned: true, date: at(0, 8, 0)},
  {id: 'm2', text: 'Anna Belova', supporting: 'Accord de livraison pour décembre – je vous enverrai après le déjeuner.', avatar: {text: 'AB'}, count: 3, date: at(0, 11, 20)},
  {id: 'm3', text: 'Assistant Pro', supporting: 'Il faut obtenir une réponse concernant la demande. № 4417', avatar: {icon: 'smart_toy'}, badge: {text: 'Attente.', tone: 'warning'}, date: at(0, 9, 5)},
  {id: 'm4', text: 'Pyotr Gavrilov', supporting: 'Rapport annuel: dernier tableur', avatar: {text: 'PG'}, count: 1, date: at(1, 18, 40)},
  {id: 'm5', text: 'Société « Aquabur »', supporting: 'Facture № 1182 de novembre', avatar: {text: 'AB', shape: 'square'}, date: at(1, 10, 15)},
  {id: 'm6', text: 'Maria Kuznetsova', supporting: 'Photos du site, 12 Fichiers', avatar: {text: 'MK'}, date: at(3, 16, 2)}];
const OLDER = [
  {id: 'o1', text: 'Service des expéditions', supporting: 'Commande № 10231 livré', avatar: {icon: 'local_shipping', shape: 'square'}, date: at(7, 12, 0)},
  {id: 'o2', text: 'Irina Sedova', supporting: 'Réunion reportée à jeudi', avatar: {text: 'IS'}, date: at(8, 9, 30)},
  {id: 'o3', text: 'Larena', supporting: 'Sauvegarde prête', avatar: {icon: 'backup', shape: 'square'}, date: at(8, 3, 0)},
  {id: 'o4', text: 'Oleg Mironov', supporting: 'Estimation de l’installation', avatar: {text: 'OM'}, date: at(9, 14, 45)}];
const ACTIONS = [{id: 'read', text: 'Lu.', icon: 'drafts'}, {id: 'archive', text: 'Archiver', icon: 'archive'}, {id: 'delete', text: 'Supprimer', icon: 'delete', destructive: true}];
const THREAD = [
  {id: 'f1', author: 'anna', 'author-name': 'Anna Belova', text: 'Bonjour! L’accord de livraison de décembre est presque prêt.'},
  {id: 'f2', author: 'me', own: true, text: 'Merci, la quantité est la même. — 40 pompes?'},
  {id: 'f3', author: 'anna', 'author-name': 'Anna Belova', text: 'Oui, plus 12 Je l’enverrai après le déjeuner..'}];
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
