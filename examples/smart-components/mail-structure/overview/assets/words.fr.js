// Libellés français du kit et des commandes de l’aperçu.
(() => {
  const libelles = {
  "sf-mail-structure": {
    "actions-label": "Actions du bloc : {title}",
    "actionsLabel": "Actions du bloc : {title}",
    "add-text": "Ajouter un bloc",
    "addText": "Ajouter un bloc",
    "delete-text": "Retirer",
    "deleteText": "Retirer",
    "down-text": "Descendre",
    "downText": "Descendre",
    "duplicate-text": "Dupliquer",
    "duplicateText": "Dupliquer",
    "empty-heading": "Ajouter le premier bloc",
    "emptyHeading": "Ajouter le premier bloc",
    "empty-text": "Titres, textes, boutons et produits se trouvent dans la bibliothèque.",
    "emptyText": "Titres, textes, boutons et produits se trouvent dans la bibliothèque.",
    "list-label": "Courriel",
    "listLabel": "Courriel",
    "pinned-text": "L’en-tête et le pied de page sont fixes. Vous pouvez les remplacer, mais leurs positions restent réservées.",
    "pinnedText": "L’en-tête et le pied de page sont fixes. Vous pouvez les remplacer, mais leurs positions restent réservées.",
    "replace-text": "Changer de variante…",
    "replaceText": "Changer de variante…",
    "settings-text": "Paramètres du courriel",
    "settingsText": "Paramètres du courriel",
    "up-text": "Monter",
    "upText": "Monter"
  },
  "sf-list": {
    "actions-label": "Actions : {text}",
    "count-label": {
      "one": "{n} non lu",
      "many": "{n} non lus",
      "other": "{n} non lus"
    },
    "empty-text": "Rien pour l’instant",
    "files-drop-text": "Relâchez pour envoyer dans « {target} »",
    "label": "Liste",
    "loading-more-text": "Chargement…",
    "loading-text": "Chargement de la liste",
    "more-text": "Afficher plus",
    "pick-label": "Choisir {text}",
    "pinned-text": "Épinglé",
    "rename-label": "Nouveau nom",
    "rename-text": "Renommer",
    "undated-text": "Sans date",
    "ungrouped-text": "Autres",
    "unread-text": "non lu",
    "untitled-text": "Sans titre"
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
