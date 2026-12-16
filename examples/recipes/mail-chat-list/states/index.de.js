const at = (daysAgo, h, m) => { const d = new Date(); d.setDate(d.getDate() - daysAgo); d.setHours(h, m, 0, 0); return d.toISOString(); };
const MANY = [
  {id: 'm1', text: 'SIMAI-Neuigkeiten', supporting: 'Eine neue Version von SIMAI Framework ist verfügbar', avatar: {icon: 'campaign', shape: 'square'}, pinned: true, date: at(0, 8, 0)},
  {id: 'm2', text: 'Anna Beyer', supporting: 'Liefervertrag für Dezember', avatar: {text: 'AB'}, count: 3, date: at(0, 11, 20)},
  {id: 'm3', text: 'Pro-Assistent', supporting: 'Antwort auf Anfrage Nr. 4417 erforderlich', avatar: {icon: 'smart_toy'}, badge: {text: 'Offen', tone: 'warning'}, date: at(0, 9, 5)},
  {id: 'm4', text: 'Peter Graf', supporting: 'Jahresbericht', avatar: {text: 'PG'}, count: 1, date: at(1, 18, 40)},
  {id: 'o2', text: 'Iris Sommer', supporting: 'Besprechung auf Donnerstag verschoben', avatar: {text: 'IS'}, date: at(8, 9, 30)}];
customElements.whenDefined('sf-list').then(() => {
  document.getElementById('empty-list').items = [];
  document.getElementById('many-list').items = MANY;
});
