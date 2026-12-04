// «Negli appunti» mostra l’intero valore copiato:
// include anche la parte non visibile nel campo.
document.addEventListener('sf-button-copy-copied', (event) => {
  const code = document.createElement('code');
  code.textContent = event.detail.text;
  document.querySelector('[data-buffer]').replaceChildren(code);
});
