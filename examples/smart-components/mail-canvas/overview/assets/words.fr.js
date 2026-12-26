// Libellés français du kit et des commandes de l’aperçu.
(() => {
  const libelles = {
  "sf-mail-canvas": {
    "frame-label": "Aperçu du courriel",
    "frameLabel": "Aperçu du courriel",
    "layer-label": "Calque de l’éditeur superposé au courriel",
    "layerLabel": "Calque de l’éditeur superposé au courriel",
    "preview-label": "Aperçu",
    "previewLabel": "Aperçu",
    "stale-text": "L’aperçu n’est plus à jour. Corrigez l’erreur dans les champs.",
    "staleText": "L’aperçu n’est plus à jour. Corrigez l’erreur dans les champs.",
    "weight-text": "Le HTML du courriel pèse {bytes} Ko (seuil d’alerte : {max} Ko). Gmail tronque les messages vers 102 Ko. Le pied de page disparaît en premier.",
    "weightText": "Le HTML du courriel pèse {bytes} Ko (seuil d’alerte : {max} Ko). Gmail tronque les messages vers 102 Ko. Le pied de page disparaît en premier.",
    "widths-label": "Largeur du courriel",
    "widthsLabel": "Largeur du courriel"
  },
  "sf-segmented": {
    "dark": "Sombre",
    "group": "Thème",
    "light": "Clair",
    "system": "Système",
    "value-missing": "Choisissez une option."
  }
};
  const inscrire = () => SF.language.registerAll('fr', libelles);
  if (window.SF?.language) inscrire();
  else window.addEventListener('sf-loader-init', inscrire, {once: true});
})();
