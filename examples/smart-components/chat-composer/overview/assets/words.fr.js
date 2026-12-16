// Libellés français du kit et des commandes de l’aperçu.
(() => {
  const libelles = {
  "sf-chat-composer": {
    "attach-label": "Joindre un fichier",
    "bad-type-text": "ce type de fichier n’est pas pris en charge",
    "busy-files-text": "Vous pourrez envoyer des pièces jointes après la réponse",
    "busy-text": "Attendez la réponse ou interrompez l’attente",
    "count-text": "{count} sur {max}",
    "drop-text": "Déposez le fichier pour le joindre",
    "field-label": "Message",
    "hint-text": "Entrée pour envoyer, Maj+Entrée pour passer à la ligne",
    "placeholder-text": "Posez une question",
    "queue-hint-text": "Entrée pour envoyer après la réponse, Maj+Entrée pour passer à la ligne",
    "queue-label": "Envoyer après la réponse",
    "send-label": "Envoyer",
    "size-b-text": "{n} o",
    "size-gb-text": "{n} Go",
    "size-kb-text": "{n} Ko",
    "size-mb-text": "{n} Mo",
    "stop-label": "Interrompre l’attente",
    "too-big-text": "le fichier dépasse {size}",
    "too-long-text": "Le message dépasse la limite de {max} caractères",
    "too-many-text": {
      "one": "vous pouvez joindre au maximum {max} fichier",
      "other": "vous pouvez joindre jusqu’à {max} fichiers"
    }
  }
};
  const inscrire = () => SF.language.registerAll('fr', libelles);
  if (window.SF?.language) inscrire();
  else window.addEventListener('sf-loader-init', inscrire, {once: true});
})();
