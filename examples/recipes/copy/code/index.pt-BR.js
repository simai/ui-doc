// “Área de transferência” mostra o conteúdo copiado ao pressionar o botão: os comandos sem
// Números de linhas.
document.addEventListener('sf-button-copy-copied', (event) => {
  const text = document.createElement('pre');
  text.className = 'm-0';
  text.textContent = event.detail.text;
  document.querySelector('[data-buffer]').replaceChildren(text);
});
