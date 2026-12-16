const result = document.querySelector('#clipboard-events-result');

// Die Schaltfläche meldet das Ergebnis. Die Seite entscheidet, wie sie darauf reagiert.
document.addEventListener('sf:copy-success', (event) => {
  result.textContent = `Kopiert: ${event.detail.text}`;
});
document.addEventListener('sf:copy-error', (event) => {
  result.textContent = `Kopieren fehlgeschlagen. Fehlercode: ${event.detail.code}`;
});
