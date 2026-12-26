const at = (daysAgo, h, m) => { const d = new Date(); d.setDate(d.getDate() - daysAgo); d.setHours(h, m, 0, 0); return d.toISOString(); };
const FEW = [
  {id: 'm2', text: 'Ana Beltrán', supporting: 'Contrato de suministro para diciembre', avatar: {text: 'AB'}, count: 3, date: at(0, 11, 20)},
  {id: 'm3', text: 'Asistente Pro', supporting: 'La solicitud requiere una respuesta n.º 4417', avatar: {icon: 'smart_toy'}, badge: {text: 'Pendiente', tone: 'warning'}, date: at(0, 9, 5)},
  {id: 'm4', text: 'Pablo García', supporting: 'Informe anual', avatar: {text: 'PG'}, count: 1, date: at(1, 18, 40)}];
customElements.whenDefined('sf-list').then(() => document.querySelectorAll('sf-list[data-list="few"]').forEach((list) => { list.items = FEW; }));
