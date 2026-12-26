const result = document.querySelector('#clipboard-events-result');

// Il pulsante segnala il risultato. La pagina decide come reagire.
document.addEventListener('sf:copy-success', (event) => {
  result.textContent = `Copiato: ${event.detail.text}`;
});
document.addEventListener('sf:copy-error', (event) => {
  result.textContent = `Copia non riuscita, codice di errore: ${event.detail.code}`;
});
