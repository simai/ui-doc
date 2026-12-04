const at = (daysAgo, h, m) => { const d = new Date(); d.setDate(d.getDate() - daysAgo); d.setHours(h, m, 0, 0); return d.toISOString(); };
const MANY = [
  {id: 'm1', text: 'Noticias SIMAI', supporting: 'Nueva versión disponible SIMAI Framework', avatar: {icon: 'campaign', shape: 'square'}, pinned: true, date: at(0, 8, 0)},
  {id: 'm2', text: 'Ana Beltrán', supporting: 'Contrato de suministro para diciembre', avatar: {text: 'AB'}, count: 3, date: at(0, 11, 20)},
  {id: 'm3', text: 'Asistente Pro', supporting: 'La solicitud requiere una respuesta n.º 4417', avatar: {icon: 'smart_toy'}, badge: {text: 'Pendiente', tone: 'warning'}, date: at(0, 9, 5)},
  {id: 'm4', text: 'Pablo García', supporting: 'Informe anual', avatar: {text: 'PG'}, count: 1, date: at(1, 18, 40)},
  {id: 'o2', text: 'Irene Salas', supporting: 'La reunión pasa al jueves', avatar: {text: 'IS'}, date: at(8, 9, 30)}];
customElements.whenDefined('sf-list').then(() => {
  document.getElementById('empty-list').items = [];
  document.getElementById('many-list').items = MANY;
});
