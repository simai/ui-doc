const at = (daysAgo, h, m) => { const d = new Date(); d.setDate(d.getDate() - daysAgo); d.setHours(h, m, 0, 0); return d.toISOString(); };
const MAIL = [
  {id: 'm1', text: 'Noticias SIMAI', supporting: 'Nueva versión de SIMAI Framework disponible', avatar: {icon: 'campaign', shape: 'square'}, pinned: true, date: at(0, 8, 0)},
  {id: 'm2', text: 'Ana Beltrán', supporting: 'Contrato de suministro para diciembre — te lo envío después de comer', avatar: {text: 'AB'}, count: 3, date: at(0, 11, 20)},
  {id: 'm3', text: 'Asistente Pro', supporting: 'La solicitud n.º 4417 requiere una respuesta', avatar: {icon: 'smart_toy'}, badge: {text: 'Pendiente', tone: 'warning'}, date: at(0, 9, 5)},
  {id: 'm4', text: 'Pablo García', supporting: 'Informe anual: última versión de la hoja de cálculo', avatar: {text: 'PG'}, count: 1, date: at(1, 18, 40)},
  {id: 'm5', text: 'Aguamar SL', supporting: 'Factura n.º 1182 de noviembre', avatar: {text: 'AB', shape: 'square'}, date: at(1, 10, 15)},
  {id: 'm6', text: 'María Cruz', supporting: 'Fotos de la obra, 12 archivos', avatar: {text: 'MC'}, date: at(3, 16, 2)}];
const OLDER = [
  {id: 'o1', text: 'Servicio de entrega', supporting: 'Pedido n.º 10231 entregado', avatar: {icon: 'local_shipping', shape: 'square'}, date: at(7, 12, 0)},
  {id: 'o2', text: 'Irene Salas', supporting: 'La reunión pasa al jueves', avatar: {text: 'IS'}, date: at(8, 9, 30)},
  {id: 'o3', text: 'Larena', supporting: 'Copia de seguridad lista', avatar: {icon: 'backup', shape: 'square'}, date: at(8, 3, 0)},
  {id: 'o4', text: 'Óscar Molina', supporting: 'Presupuesto de instalación', avatar: {text: 'OM'}, date: at(9, 14, 45)}];
const ACTIONS = [{id: 'read', text: 'Leído', icon: 'drafts'}, {id: 'archive', text: 'Archivar', icon: 'archive'}, {id: 'delete', text: 'Eliminar', icon: 'delete', destructive: true}];
const THREAD = [
  {id: 'f1', author: 'anna', 'author-name': 'Ana Beltrán', text: '¡Hola! El contrato de suministro de diciembre está casi listo.'},
  {id: 'f2', author: 'me', own: true, text: 'Gracias. ¿Se mantienen las 40 bombas?'},
  {id: 'f3', author: 'anna', 'author-name': 'Ana Beltrán', text: 'Sí, más 12 filtros adicionales. Te lo envío después de comer.'}];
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
