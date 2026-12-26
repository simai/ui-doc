// La página comprueba el código, como lo haría una aplicación: el campo sólo dice que el código está entero. Un código incorrecto marca el campo inválido, una nueva edición lo borra.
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
    status.textContent = 'Comprobando el código…';
    setTimeout(() => {
      const ok = event.detail.value === '246810';
      code.toggleAttribute('invalid', !ok);
      if (ok) {
        code.removeAttribute('error-message');
        status.textContent = 'Código correcto. Has iniciado sesión.';
      } else {
        code.setAttribute('error-message', 'Código incorrecto. Revisa el mensaje y vuelve a introducirlo.');
        status.textContent = 'Código incorrecto.';
      }
    }, 600);
  });
};

initializeVerifyExample();
