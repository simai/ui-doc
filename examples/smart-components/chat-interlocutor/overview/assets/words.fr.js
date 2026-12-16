// Libellés français du kit et des commandes de l’aperçu.
(() => {
  const libelles = {
  "sf-chat-interlocutor": {
    "assistant-text": "Assistant",
    "button-label": "Assistant : {title}",
    "change-text": "Changer d’assistant ouvre une nouvelle conversation",
    "group-knowledge-text": "Assistants des bases de connaissances",
    "group-own-text": "Mes assistants",
    "menu-label": "Choisir un assistant",
    "search-empty-text": "Aucun résultat",
    "search-placeholder": "Rechercher un assistant"
  },
  "sf-menu-context": {
    "close": "Fermer",
    "back": "Retour",
    "on": "Activé",
    "off": "Désactivé",
    "selected": "{count} sélectionné(s)"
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
