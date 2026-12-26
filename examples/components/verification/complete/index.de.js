const result = document.querySelector('#verification-complete-result');

// Die Seite prüft den Code. Die Komponente meldet nur, dass die Eingabe vollständig ist.
const checkCode = (value) => {
  result.textContent = value === '123456'
    ? `Code ${value} bestätigt.`
    : `Code ${value} ist falsch. Prüfen Sie die Nachricht.`;
};

document.addEventListener('verification:complete', (event) => {
  checkCode(event.detail.value);
});
