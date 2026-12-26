// group-by="day" grupos por el día calendario de la fecha de cada fila en el huso horario del lector; las fechas aquí se cuentan a partir de ahora.
const hoursAgo = (hours) => new Date(Date.now() - hours * 3600 * 1000).toISOString();

const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-group-day');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: [
    {id: 't1', text: 'Devolución de producto', supporting: 'Asistente: formule la solicitud…', date: hoursAgo(0.5)},
    {id: 't2', text: 'Plan trimestral', supporting: 'Tú: te envío mañana', date: hoursAgo(26)},
    {id: 't3', text: 'Acceso a informes', date: hoursAgo(28)},
    {id: 't4', text: 'Planes', date: hoursAgo(24 * 9)},
  ], options: {hasMore: false}});
};

initialize();
