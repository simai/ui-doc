// A mensagem continua no lugar enquanto a página executa a ação. Aqui o fechamento fica na memória. Em um site, a página pode salvar a preferência da pessoa.
const dismissed = new Set();
const saveDismissed = (key) => dismissed.add(key);

const initialize = async () => {
  await customElements.whenDefined('sf-alert');
  const alert = document.querySelector('#alert-actions');
  const state = document.querySelector('#alert-actions-state');
  if (!alert || alert.dataset.exampleReady === 'true') return;
  alert.dataset.exampleReady = 'true';

  const openAddressForm = () => { state.textContent = 'A página abriria o formulário de endereço.'; };
  alert.onAction((action) => {
    if (action === 'edit-address') openAddressForm();
  });
  alert.onClose(() => {
    saveDismissed('delivery-warning');
    state.textContent = `Mensagem fechada. Itens dispensados: ${[...dismissed].join(', ')}`;
  });
};

initialize();
