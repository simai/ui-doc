// Etichette italiane dei componenti nella dimostrazione.
(() => {
  const testi = {
  "sf-mail-canvas": {
    "frame-label": "L'email in anteprima",
    "frameLabel": "L'email in anteprima",
    "layer-label": "Il livello dell'editor sopra la lettera",
    "layerLabel": "Il livello dell'editor sopra la lettera",
    "preview-label": "Anteprima",
    "previewLabel": "Anteprima",
    "stale-text": "L'anteprima è obsoleta: correggere l'errore nei campi.",
    "staleText": "L'anteprima è obsoleta: correggere l'errore nei campi.",
    "weight-text": "La lettera HTML è {bytes} KB (l'avviso inizia da {max} Gmail inserisce una lettera a circa 102 KB e il piè di pagina viene perso per primo.",
    "weightText": "La lettera HTML è {bytes} KB (l'avviso inizia da {max} Gmail inserisce una lettera a circa 102 KB e il piè di pagina viene perso per primo.",
    "widths-label": "Larghezza email",
    "widthsLabel": "Larghezza email"
  },
  "sf-segmented": {
    "dark": "Scuro",
    "group": "Tema",
    "light": "Chiaro",
    "system": "Sistema",
    "value-missing": "Scegli un’opzione."
  }
};
  const registra = () => SF.language.registerAll('it', testi);
  if (window.SF?.language) registra();
  else window.addEventListener('sf-loader-init', registra, {once: true});
})();
