const at = (daysAgo, h, m) => { const d = new Date(); d.setDate(d.getDate() - daysAgo); d.setHours(h, m, 0, 0); return d.toISOString(); };
const FEW = [
  {id: 'm2', text: 'Anna Belova', supporting: 'December supply agreement', avatar: {text: 'AB'}, count: 3, date: at(0, 11, 20)},
  {id: 'm3', text: 'Assistant Pro', supporting: 'Request needs a reply No. 4417', avatar: {icon: 'smart_toy'}, badge: {text: 'Waiting', tone: 'warning'}, date: at(0, 9, 5)},
  {id: 'm4', text: 'Pyotr Gavrilov', supporting: 'Annual report', avatar: {text: 'PG'}, count: 1, date: at(1, 18, 40)}];
customElements.whenDefined('sf-list').then(() => document.querySelectorAll('sf-list[data-list="few"]').forEach((list) => { list.items = FEW; }));
