const at = (daysAgo, h, m) => { const d = new Date(); d.setDate(d.getDate() - daysAgo); d.setHours(h, m, 0, 0); return d.toISOString(); };
const FEW = [
  {id: 'm2', text: 'Anna Belli', supporting: 'Accordo di fornitura di dicembre', avatar: {text: 'AB'}, count: 3, date: at(0, 11, 20)},
  {id: 'm3', text: 'Assistente Pro', supporting: 'Richiesta ha bisogno di una risposta No. 4417', avatar: {icon: 'smart_toy'}, badge: {text: 'Aspettando', tone: 'warning'}, date: at(0, 9, 5)},
  {id: 'm4', text: 'Pietro Greco', supporting: 'Relazione annuale', avatar: {text: 'PG'}, count: 1, date: at(1, 18, 40)}];
customElements.whenDefined('sf-list').then(() => document.querySelectorAll('sf-list[data-list="few"]').forEach((list) => { list.items = FEW; }));
