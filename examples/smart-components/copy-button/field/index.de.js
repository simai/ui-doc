// Die Ausgabe zeigt den vollständigen Feldwert aus der Zwischenablage.
document.addEventListener('sf-button-copy-copied', (event) => {
  const code = document.createElement('code');
  code.textContent = event.detail.text;
  document.querySelector('[data-buffer]').replaceChildren(code);
});
