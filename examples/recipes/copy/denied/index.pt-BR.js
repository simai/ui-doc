// A recusa é simulada: para esta imprensa o quadro retém a área de transferência
// e o fallback, como uma página em um quadro sem acesso à área de transferência faria.
const button = document.querySelector('sf-button-copy');
button.addEventListener('click', () => {
  const clipboard = navigator.clipboard;
  const writeText = clipboard?.writeText;
  const execCommand = document.execCommand;
  if (clipboard) clipboard.writeText = () => Promise.reject(new DOMException('Write permission denied.', 'NotAllowedError'));
  document.execCommand = () => false;
  setTimeout(() => {
    if (clipboard) delete clipboard.writeText;
    if (clipboard && clipboard.writeText !== writeText) clipboard.writeText = writeText;
    document.execCommand = execCommand;
  }, 1000);
}, true);

// O botão selecionou a chave e mostra quais chaves copiam acima de si;
// A página diz apenas o que está na área de transferência.
button.addEventListener('sf-button-copy-copy-failed', (event) => {
  document.querySelector('[data-buffer]').textContent = `vazio — o navegador de acesso negado (${event.detail.code})`;
});
