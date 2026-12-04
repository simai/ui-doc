const result = document.querySelector('#clipboard-events-result');

// El botón comunica el resultado y la página decide cómo usarlo.
document.addEventListener('sf:copy-success', (event) => {
  result.textContent = `Copiado: ${event.detail.text}`;
});
document.addEventListener('sf:copy-error', (event) => {
  result.textContent = `No se ha podido copiar. Código de error: ${event.detail.code}`;
});
