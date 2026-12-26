const at = (daysAgo, h, m) => { const d = new Date(); d.setDate(d.getDate() - daysAgo); d.setHours(h, m, 0, 0); return d.toISOString(); };
const MANY = [
  {id: 'm1', text: 'SIMAI', supporting: 'Nova versão disponível SIMAI Framework', avatar: {icon: 'campaign', shape: 'square'}, pinned: true, date: at(0, 8, 0)},
  {id: 'm2', text: 'Ana Barros', supporting: 'Acordo de fornecimento de dezembro', avatar: {text: 'AB'}, count: 3, date: at(0, 11, 20)},
  {id: 'm3', text: 'Assistente Pro', supporting: 'Pedido precisa de uma resposta No. 4417', avatar: {icon: 'smart_toy'}, badge: {text: 'Esperando', tone: 'warning'}, date: at(0, 9, 5)},
  {id: 'm4', text: 'Pedro Gomes', supporting: 'Relatório anual', avatar: {text: 'PG'}, count: 1, date: at(1, 18, 40)},
  {id: 'o2', text: 'Irina Sedova', supporting: 'Reunião mudada para quinta-feira', avatar: {text: 'É'}, date: at(8, 9, 30)}];
customElements.whenDefined('sf-list').then(() => {
  document.getElementById('empty-list').items = [];
  document.getElementById('many-list').items = MANY;
});
