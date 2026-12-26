document.querySelector('#many').addEventListener('click', () => {
  ['E-mail enviado', 'E-mail enviado', 'Contato adicionado', 'Arquivo carregado', 'Modelo salvo']
    .forEach((title, index) => setTimeout(() => SF.notify({status: 'success', title}), index * 150));
});
