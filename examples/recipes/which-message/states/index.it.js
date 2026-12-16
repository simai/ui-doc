document.querySelector('#many').addEventListener('click', () => {
  ['Email inviata', 'Email inviata', 'Contatto aggiunto', 'File caricato', 'Modello salvato']
    .forEach((title, index) => setTimeout(() => SF.notify({status: 'success', title}), index * 150));
});
