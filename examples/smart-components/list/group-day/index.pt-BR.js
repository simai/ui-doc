// group-by="day" agrupa por dia do calendário de cada data da linha, conforme o fuso horário do leitor; as datas aqui são contadas a partir do momento atual.
const hoursAgo = (hours) => new Date(Date.now() - hours * 3600 * 1000).toISOString();

const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-group-day');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: [
    {id: 't1', text: 'Retorno de produto', supporting: 'Assistente: preencha a solicitação…', date: hoursAgo(0.5)},
    {id: 't2', text: 'Plano por trimestre', supporting: 'Você: envio amanhã', date: hoursAgo(26)},
    {id: 't3', text: 'Acesso a relatórios', date: hoursAgo(28)},
    {id: 't4', text: 'Tarifas', date: hoursAgo(24 * 9)},
  ], options: {hasMore: false}});
};

initialize();
