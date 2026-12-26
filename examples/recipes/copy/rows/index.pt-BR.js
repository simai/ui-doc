// “Área de transferência” mostra o conteúdo copiado ao pressionar o botão: o evento carrega o texto.
document.addEventListener('sf-button-copy-copied', (event) => {
  const buffer = document.querySelector('[data-buffer]');
  const code = document.createElement('code');
  code.textContent = event.detail.text;
  buffer.replaceChildren(code);
});
