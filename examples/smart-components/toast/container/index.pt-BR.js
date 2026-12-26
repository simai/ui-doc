// O contêiner já existe quando a página carrega e funciona como região dinâmica. O leitor de tela anuncia cada mensagem inserida sem exigir uma função ARIA na mensagem. O contêiner define o canto, a ordem e o espaçamento. Cada mensagem se remove ao fechar ou ao expirar.
const initializeToastContainer = () => {
  const trigger = document.getElementById('toast-container-trigger');
  const container = document.getElementById('toast-container-demo');
  if (!trigger || !container || trigger.dataset.exampleReady === 'true') return;
  trigger.dataset.exampleReady = 'true';

  trigger.addEventListener('click', () => {
    const toast = document.createElement('sf-toast');
    toast.setAttribute('status', 'success');
    toast.setAttribute('icon', 'check_circle');
    toast.setAttribute('heading', 'Rascunho salvo');
    toast.setAttribute('duration', '5000');
    toast.setAttribute('close-label', 'Fechar mensagem');
    container.append(toast);
  });
};

initializeToastContainer();
