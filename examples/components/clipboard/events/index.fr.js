const result = document.querySelector('#clipboard-events-result');

// Le bouton signale le résultat. La page décide de la suite.
document.addEventListener('sf:copy-success', (event) => {
  result.textContent = `Copié : ${event.detail.text}`;
});
document.addEventListener('sf:copy-error', (event) => {
  result.textContent = `Échec de la copie. Code d’erreur : ${event.detail.code}`;
});
