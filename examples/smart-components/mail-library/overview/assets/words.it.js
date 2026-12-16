// Etichette italiane dei componenti nella dimostrazione.
(() => {
  const testi = {
  "sf-mail-library": {
    "add-text": "Aggiungi",
    "addText": "Aggiungi",
    "all-text": "Tutti",
    "allText": "Tutti",
    "category-label": "Categoria",
    "categoryLabel": "Categoria",
    "change-variant-text": "Cambia la variante:",
    "changeVariantText": "Cambia la variante:",
    "current-text": "nella lettera ora",
    "currentText": "nella lettera ora",
    "nothing-found-heading": "Nessun risultato",
    "nothingFoundHeading": "Nessun risultato",
    "nothing-found-text": "Prova un'altra parola: un blocco si trova con il suo nome e per quello che è per",
    "nothingFoundText": "Prova un'altra parola: un blocco si trova con il suo nome e per quello che è per",
    "search-label": "Trova un blocco",
    "searchLabel": "Trova un blocco"
  },
  "sf-empty-state": {
    "create": "Crea",
    "error-text": "Riprova",
    "error-title": "Impossibile caricare",
    "first-use-text": "Crea il primo elemento e comparirà qui",
    "first-use-title": "Ancora niente",
    "no-access-text": "Chiedi l’accesso a un amministratore",
    "no-access-title": "Nessun accesso",
    "no-data-text": "Compariranno qui una volta aggiunti",
    "no-data-title": "Ancora nessun elemento",
    "nothing-found-text": "Prova un’altra ricerca o altri filtri",
    "nothing-found-title": "Nessun risultato",
    "offline-text": "Controlla la connessione; riproveremo quando tornerà",
    "offline-title": "Nessuna connessione",
    "processing-share": "Fatto",
    "processing-text": "Potrebbe richiedere qualche minuto. Il risultato comparirà qui; puoi chiudere la pagina",
    "processing-title": "In preparazione",
    "retry": "Riprova"
  }
};
  const registra = () => SF.language.registerAll('it', testi);
  if (window.SF?.language) registra();
  else window.addEventListener('sf-loader-init', registra, {once: true});
})();
