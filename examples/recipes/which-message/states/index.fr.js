document.querySelector('#many').addEventListener('click', () => {
  ['Courriel envoyé', 'Courriel envoyé', 'Contact ajouté', 'Fichier téléversé', 'Modèle enregistré']
    .forEach((title, index) => setTimeout(() => SF.notify({status: 'success', title}), index * 150));
});
