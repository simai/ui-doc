const result = document.querySelector('#verification-complete-result');

// La pagina verifica il codice. Il componente segnala quando tutte le cifre sono presenti.
const checkCode = (value) => {
  result.textContent = value === '123456'
    ? `Codice ${value} confermato.`
    : `Codice ${value} non valido: controlla il messaggio.`;
};

document.addEventListener('verification:complete', (event) => {
  checkCode(event.detail.value);
});
