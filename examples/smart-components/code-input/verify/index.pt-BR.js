// O campo informa quando o código está completo. A página valida o código e marca o campo como inválido se ele estiver errado. Uma nova edição limpa o erro.
const initializeVerifyExample = async () => {
  await customElements.whenDefined('sf-input-code');
  const code = document.getElementById('verify-code');
  const status = document.getElementById('verify-status');
  if (!code || code.dataset.exampleReady === 'true') return;
  code.dataset.exampleReady = 'true';
  code.addEventListener('input', () => {
    if (code.hasAttribute('invalid')) {
      code.removeAttribute('invalid');
      code.removeAttribute('error-message');
    }
  });
  code.addEventListener('sf-input-code-completed', (event) => {
    status.textContent = 'Verificando o código…';
    setTimeout(() => {
      const ok = event.detail.value === '246810';
      code.toggleAttribute('invalid', !ok);
      if (ok) {
        code.removeAttribute('error-message');
        status.textContent = 'Código confirmado. Você entrou na conta.';
      } else {
        code.setAttribute('error-message', 'Código incorreto. Confira a mensagem e tente novamente.');
        status.textContent = 'Código incorreto.';
      }
    }, 600);
  });
};

initializeVerifyExample();
