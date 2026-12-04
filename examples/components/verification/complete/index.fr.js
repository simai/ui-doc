const result = document.querySelector('#verification-complete-result');

// La page vérifie le code. Le composant signale seulement que la saisie est complète.
const checkCode = (value) => {
  result.textContent = value === '123456'
    ? `Code ${value} confirmé.`
    : `Le code ${value} est incorrect. Vérifiez le message.`;
};

document.addEventListener('verification:complete', (event) => {
  checkCode(event.detail.value);
});
