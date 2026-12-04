// Libellés français du kit et des commandes de l’aperçu.
(() => {
  const libelles = {
  "sf-mail-letters": {
    "actions-label": "Actions du courriel : {title}",
    "actionsLabel": "Actions du courriel : {title}",
    "copy-text": "Copier",
    "copyText": "Copier",
    "create-text": "Nouveau courriel",
    "createText": "Nouveau courriel",
    "current-text": "actuellement ouvert",
    "currentText": "actuellement ouvert",
    "delete-text": "Supprimer",
    "deleteText": "Supprimer",
    "empty-heading": "Aucun courriel pour le moment",
    "emptyHeading": "Aucun courriel pour le moment",
    "empty-text": "Créez un courriel ou ouvrez un fichier de projet.",
    "emptyText": "Créez un courriel ou ouvrez un fichier de projet.",
    "nothing-found-heading": "Aucun résultat",
    "nothingFoundHeading": "Aucun résultat",
    "nothing-found-text": "Aucun courriel ne porte ce nom.",
    "nothingFoundText": "Aucun courriel ne porte ce nom.",
    "open-text": "Ouvrir",
    "openText": "Ouvrir",
    "order-changed-text": "Dernières modifications en premier",
    "orderChangedText": "Dernières modifications en premier",
    "order-label": "Ordre",
    "orderLabel": "Ordre",
    "order-title-text": "Par nom",
    "orderTitleText": "Par nom",
    "rename-text": "Renommer",
    "renameText": "Renommer",
    "search-label": "Rechercher par nom",
    "searchLabel": "Rechercher par nom"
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
  },
  "sf-menu-context": {
    "close": "Fermer",
    "back": "Retour",
    "on": "Activé",
    "off": "Désactivé",
    "selected": "{count} sélectionné(s)"
  }
};
  const inscrire = () => SF.language.registerAll('fr', libelles);
  if (window.SF?.language) inscrire();
  else window.addEventListener('sf-loader-init', inscrire, {once: true});
})();
