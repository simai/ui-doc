const at = (daysAgo, h, m) => { const d = new Date(); d.setDate(d.getDate() - daysAgo); d.setHours(h, m, 0, 0); return d.toISOString(); };
const FEW = [
  {id: 'm2', text: 'Anna Belova', supporting: 'Contrat de fourniture pour décembre', avatar: {text: 'AB'}, count: 3, date: at(0, 11, 20)},
  {id: 'm3', text: 'Assistant Pro', supporting: 'Il faut obtenir une réponse concernant la demande. № 4417', avatar: {icon: 'smart_toy'}, badge: {text: 'Attente.', tone: 'warning'}, date: at(0, 9, 5)},
  {id: 'm4', text: 'Pyotr Gavrilov', supporting: 'Rapport annuel', avatar: {text: 'PG'}, count: 1, date: at(1, 18, 40)}];
customElements.whenDefined('sf-list').then(() => document.querySelectorAll('sf-list[data-list="few"]').forEach((list) => { list.items = FEW; }));
