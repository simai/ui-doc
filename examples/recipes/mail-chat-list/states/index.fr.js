const at = (daysAgo, h, m) => { const d = new Date(); d.setDate(d.getDate() - daysAgo); d.setHours(h, m, 0, 0); return d.toISOString(); };
const MANY = [
  {id: 'm1', text: 'Actualités SIMAI', supporting: 'Nouvelle version disponible SIMAI Framework', avatar: {icon: 'campaign', shape: 'square'}, pinned: true, date: at(0, 8, 0)},
  {id: 'm2', text: 'Anna Belova', supporting: 'Contrat de fourniture pour décembre', avatar: {text: 'AB'}, count: 3, date: at(0, 11, 20)},
  {id: 'm3', text: 'Assistant Pro', supporting: 'Il faut obtenir une réponse concernant la demande. № 4417', avatar: {icon: 'smart_toy'}, badge: {text: 'Attente.', tone: 'warning'}, date: at(0, 9, 5)},
  {id: 'm4', text: 'Pyotr Gavrilov', supporting: 'Rapport annuel', avatar: {text: 'PG'}, count: 1, date: at(1, 18, 40)},
  {id: 'o2', text: 'Irina Sedova', supporting: 'Réunion reportée à jeudi', avatar: {text: 'IS'}, date: at(8, 9, 30)}];
customElements.whenDefined('sf-list').then(() => {
  document.getElementById('empty-list').items = [];
  document.getElementById('many-list').items = MANY;
});
