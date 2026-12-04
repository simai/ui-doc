// O campo participa do formulário como botões de opção e caixas de seleção nativos. Envia uma entrada por valor selecionado. Se nada estiver selecionado, não envia nenhuma. Com required, é preciso selecionar um cartão para enviar.
const initialize = async () => {
  await customElements.whenDefined('sf-input-choice');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const form = document.querySelector('#choice-form');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    docara.example.log('submit', {delivery: data.getAll('delivery'), targets: data.getAll('targets')});
  });
  form.addEventListener('reset', () => docara.example.log('reset', 'os valores voltaram ao valor do atributo value'));
};

initialize();
