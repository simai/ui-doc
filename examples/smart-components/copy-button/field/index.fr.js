// « Presse-papiers » affiche toute la valeur copiée, y compris la partie qui dépasse la largeur du champ.
document.addEventListener('sf-button-copy-copied', (event) => {
  const code = document.createElement('code');
  code.textContent = event.detail.text;
  document.querySelector('[data-buffer]').replaceChildren(code);
});
