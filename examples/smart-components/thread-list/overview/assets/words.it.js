// Etichette italiane dei componenti nella dimostrazione.
(() => {
  const testi = {
  "sf-chat-threads": {
    "activity-done": "Pronto",
    "activity-failed": "Fallito",
    "activity-running": "Corrente",
    "activity-stopped": "Fermato",
    "activity-waiting": "Ha bisogno del tuo input",
    "archive-empty-text": "L'archivio è vuoto",
    "archive-text": "Archivio",
    "archive-view": "Archivio",
    "back-text": "Torna alle conversazioni",
    "create-text": "Nuova conversazione",
    "empty-text": "Ancora nessuna conversazione",
    "label": "Conversazioni",
    "unarchive-text": "Ripristina dall'archivio"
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
  "sf-dropdown": {
    "inherited": "ereditato",
    "reset": "Ripristina il valore ereditato",
    "described": "Valore ereditato: {value}",
    "search": "Cerca",
    "empty": "Non selezionato",
    "value-missing": "Scegli un’opzione",
    "help": "Maggiori informazioni: {label}",
    "nothing-found": "Nessun risultato"
  }
};
  const registra = () => SF.language.registerAll('it', testi);
  if (window.SF?.language) registra();
  else window.addEventListener('sf-loader-init', registra, {once: true});
})();
