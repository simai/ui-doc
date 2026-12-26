// Libellés français du kit et des commandes de l’aperçu.
(() => {
  const libelles = {
  "sf-mail-library": {
    "add-text": "Ajouter",
    "addText": "Ajouter",
    "all-text": "Tout",
    "allText": "Tout",
    "category-label": "Catégorie",
    "categoryLabel": "Catégorie",
    "change-variant-text": "Changer de variante :",
    "changeVariantText": "Changer de variante :",
    "current-text": "actuellement dans le courriel",
    "currentText": "actuellement dans le courriel",
    "nothing-found-heading": "Aucun résultat",
    "nothingFoundHeading": "Aucun résultat",
    "nothing-found-text": "Essayez un autre mot. Vous pouvez rechercher un bloc par son nom ou sa fonction.",
    "nothingFoundText": "Essayez un autre mot. Vous pouvez rechercher un bloc par son nom ou sa fonction.",
    "search-label": "Rechercher un bloc",
    "searchLabel": "Rechercher un bloc"
  },
  "sf-empty-state": {
    "create": "Créer",
    "error-text": "Réessayer",
    "error-title": "Chargement impossible",
    "first-use-text": "Créez le premier élément, il apparaîtra ici",
    "first-use-title": "Rien pour l’instant",
    "no-access-text": "Demandez l’accès à un administrateur",
    "no-access-title": "Accès refusé",
    "no-data-text": "Ils apparaîtront ici une fois ajoutés",
    "no-data-title": "Aucun élément pour l’instant",
    "nothing-found-text": "Essayez une autre recherche ou d’autres filtres",
    "nothing-found-title": "Aucun résultat",
    "offline-text": "Vérifiez votre connexion ; nous réessaierons dès son retour",
    "offline-title": "Pas de connexion",
    "processing-share": "Terminé",
    "processing-text": "Cela peut prendre quelques minutes. Le résultat apparaîtra ici ; vous pouvez fermer la page",
    "processing-title": "En préparation",
    "retry": "Réessayer"
  }
};
  const inscrire = () => SF.language.registerAll('fr', libelles);
  if (window.SF?.language) inscrire();
  else window.addEventListener('sf-loader-init', inscrire, {once: true});
})();
