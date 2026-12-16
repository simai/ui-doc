// Etichette italiane dei componenti nella dimostrazione.
(() => {
  const testi = {
  "sf-mail-letters": {
    "actions-label": "Azioni lettera: {title}",
    "actionsLabel": "Azioni lettera: {title}",
    "copy-text": "Copia",
    "copyText": "Copia",
    "create-text": "Nuova email",
    "createText": "Nuova email",
    "current-text": "aperto ora",
    "currentText": "aperto ora",
    "delete-text": "Elimina",
    "deleteText": "Elimina",
    "empty-heading": "Ancora nessuna email",
    "emptyHeading": "Ancora nessuna email",
    "empty-text": "Creare una nuova email o aprire un progetto da un file.",
    "emptyText": "Creare una nuova email o aprire un progetto da un file.",
    "nothing-found-heading": "Nessun risultato",
    "nothingFoundHeading": "Nessun risultato",
    "nothing-found-text": "Nessuna email ha questo nome.",
    "nothingFoundText": "Nessuna email ha questo nome.",
    "open-text": "Apri",
    "openText": "Apri",
    "order-changed-text": "Cambiato prima",
    "orderChangedText": "Cambiato prima",
    "order-label": "Ordine",
    "orderLabel": "Ordine",
    "order-title-text": "Per nome",
    "orderTitleText": "Per nome",
    "rename-text": "Rinomina",
    "renameText": "Rinomina",
    "search-label": "Ricerca per nome",
    "searchLabel": "Ricerca per nome"
  },
  "sf-list": {
    "actions-label": "Azioni: {text}",
    "count-label": {
      "one": "{n} non letto",
      "many": "{n} non letti",
      "other": "{n} non letti"
    },
    "empty-text": "Ancora niente",
    "files-drop-text": "Rilascia per caricare in «{target}»",
    "label": "Elenco",
    "loading-more-text": "Caricamento…",
    "loading-text": "Caricamento dell’elenco",
    "more-text": "Mostra altro",
    "pick-label": "Scegli {text}",
    "pinned-text": "Fissato",
    "rename-label": "Nuovo nome",
    "rename-text": "Rinomina",
    "undated-text": "Senza data",
    "ungrouped-text": "Altro",
    "unread-text": "non letto",
    "untitled-text": "Senza titolo"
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
  },
  "sf-menu-context": {
    "close": "Chiudi",
    "back": "Indietro",
    "on": "Attivo",
    "off": "Disattivo",
    "selected": "{count} selezionati"
  }
};
  const registra = () => SF.language.registerAll('it', testi);
  if (window.SF?.language) registra();
  else window.addEventListener('sf-loader-init', registra, {once: true});
})();
