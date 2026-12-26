// Libellés français du kit et des commandes de l’aperçu.
(() => {
  const libelles = {
  "sf-chat-threads": {
    "activity-done": "Prêt",
    "activity-failed": "Échec",
    "activity-running": "En cours",
    "activity-stopped": "Arrêté",
    "activity-waiting": "Votre intervention est nécessaire",
    "archive-empty-text": "Les archives sont vides",
    "archive-text": "Archiver",
    "archive-view": "Archiver",
    "back-text": "Revenir aux conversations",
    "create-text": "Nouvelle conversation",
    "empty-text": "Aucune conversation pour le moment",
    "label": "Conversations",
    "unarchive-text": "Désarchiver"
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
  "sf-dropdown": {
    "inherited": "hérité",
    "reset": "Rétablir la valeur héritée",
    "described": "Valeur héritée : {value}",
    "search": "Rechercher",
    "empty": "Non sélectionné",
    "value-missing": "Choisissez une option",
    "help": "En savoir plus : {label}",
    "nothing-found": "Aucun résultat"
  }
};
  const inscrire = () => SF.language.registerAll('fr', libelles);
  if (window.SF?.language) inscrire();
  else window.addEventListener('sf-loader-init', inscrire, {once: true});
})();
