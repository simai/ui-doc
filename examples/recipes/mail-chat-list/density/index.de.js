const at = (daysAgo, h, m) => { const d = new Date(); d.setDate(d.getDate() - daysAgo); d.setHours(h, m, 0, 0); return d.toISOString(); };
const FEW = [
  {id: 'm2', text: 'Anna Beyer', supporting: 'Liefervertrag für Dezember', avatar: {text: 'AB'}, count: 3, date: at(0, 11, 20)},
  {id: 'm3', text: 'Pro-Assistent', supporting: 'Antwort auf Anfrage Nr. 4417 erforderlich', avatar: {icon: 'smart_toy'}, badge: {text: 'Offen', tone: 'warning'}, date: at(0, 9, 5)},
  {id: 'm4', text: 'Peter Graf', supporting: 'Jahresbericht', avatar: {text: 'PG'}, count: 1, date: at(1, 18, 40)}];
customElements.whenDefined('sf-list').then(() => document.querySelectorAll('sf-list[data-list="few"]').forEach((list) => { list.items = FEW; }));
