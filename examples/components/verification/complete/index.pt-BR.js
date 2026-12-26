const result = document.querySelector('#verification-complete-result');

// A página valida o código. O componente apenas sinaliza que ele está completo.
const checkCode = (value) => {
  result.textContent = value === '123456'
    ? `Código ${value} confirmado.`
    : `Código ${value} incorreto. Confira a mensagem.`;
};

document.addEventListener('verification:complete', (event) => {
  checkCode(event.detail.value);
});
