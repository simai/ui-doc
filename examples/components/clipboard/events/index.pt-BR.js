const result = document.querySelector('#clipboard-events-result');

// O botão informa o resultado. A página define o que fazer com ele.
document.addEventListener('sf:copy-success', (event) => {
  result.textContent = `Copiado: ${event.detail.text}`;
});
document.addEventListener('sf:copy-error', (event) => {
  result.textContent = `Não foi possível copiar. Código do erro: ${event.detail.code}`;
});
