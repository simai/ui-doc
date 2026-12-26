// change carrega o valor anterior, o valor e o item; select() e clear() enviam o mesmo evento.
const initialize = async () => {
  await customElements.whenDefined('sf-segmented');
  const group = document.querySelector('sf-segmented');
  if (!group || group.dataset.exampleReady === 'true') return;
  group.dataset.exampleReady = 'true';
  group.addEventListener('change', (event) => {
    const {previous, value, item} = event.detail;
    docara.example.log('change', {
      previous,
      value,
      item: item ? {value: item.value, label: item.label} : null,
    });
  });
  document.querySelector('[data-action="select"]').addEventListener('click', () => group.select({value: 'month'}));
  document.querySelector('[data-action="clear"]').addEventListener('click', () => group.clear());
};

initialize();
