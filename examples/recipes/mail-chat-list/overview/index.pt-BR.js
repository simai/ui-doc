const at = (daysAgo, h, m) => { const d = new Date(); d.setDate(d.getDate() - daysAgo); d.setHours(h, m, 0, 0); return d.toISOString(); };
const MAIL = [
  {id: 'm1', text: 'SIMAI', supporting: 'Nova versão disponível SIMAI Framework', avatar: {icon: 'campaign', shape: 'square'}, pinned: true, date: at(0, 8, 0)},
  {id: 'm2', text: 'Ana Barros', supporting: 'Acordo de fornecimento de dezembro — Vou mandar depois do almoço', avatar: {text: 'AB'}, count: 3, date: at(0, 11, 20)},
  {id: 'm3', text: 'Assistente Pro', supporting: 'Pedido precisa de uma resposta No. 4417', avatar: {icon: 'smart_toy'}, badge: {text: 'Esperando', tone: 'warning'}, date: at(0, 9, 5)},
  {id: 'm4', text: 'Pedro Gomes', supporting: 'Relatório anual: última planilha', avatar: {text: 'PG'}, count: 1, date: at(1, 18, 40)},
  {id: 'm5', text: 'Aquabur LLC', supporting: 'Fatura No 1182 para novembro', avatar: {text: 'AB', shape: 'square'}, date: at(1, 10, 15)},
  {id: 'm6', text: 'Maria Kuznetsova', supporting: 'Fotos do site, 12 arquivos', avatar: {text: 'MK'}, date: at(3, 16, 2)}];
const OLDER = [
  {id: 'o1', text: 'Serviço de entrega', supporting: 'N.o de ordem 10231 entregue', avatar: {icon: 'local_shipping', shape: 'square'}, date: at(7, 12, 0)},
  {id: 'o2', text: 'Irina Sedova', supporting: 'Reunião mudada para quinta-feira', avatar: {text: 'É'}, date: at(8, 9, 30)},
  {id: 'o3', text: 'Larena', supporting: 'Backup pronto', avatar: {icon: 'backup', shape: 'square'}, date: at(8, 3, 0)},
  {id: 'o4', text: 'Oleg Mirónov', supporting: 'Estimativa de instalação', avatar: {text: 'OM'}, date: at(9, 14, 45)}];
const ACTIONS = [{id: 'read', text: 'Ler', icon: 'drafts'}, {id: 'archive', text: 'Arquivo', icon: 'archive'}, {id: 'delete', text: 'Excluir', icon: 'delete', destructive: true}];
const THREAD = [
  {id: 'f1', author: 'anna', 'author-name': 'Ana Barros', text: 'O acordo de fornecimento de dezembro está quase pronto.'},
  {id: 'f2', author: 'me', own: true, text: 'A quantidade é a mesma — 40 bombas?'},
  {id: 'f3', author: 'anna', 'author-name': 'Ana Barros', text: 'Sim, mais 12 filtros. Eu vou enviá-lo depois do almoço.'}];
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
