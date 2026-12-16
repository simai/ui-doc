const result = document.querySelector('#verification-complete-result');

// La página comprueba el código. El componente avisa cuando se completa la entrada.
const checkCode = (value) => {
  result.textContent = value === '123456'
    ? `Código ${value} confirmado.`
    : `El código ${value} es incorrecto. Comprueba el mensaje.`;
};

document.addEventListener('verification:complete', (event) => {
  checkCode(event.detail.value);
});
