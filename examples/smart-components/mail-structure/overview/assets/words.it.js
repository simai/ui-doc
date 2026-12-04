// Etichette italiane dei componenti nella dimostrazione.
(() => {
  const testi = {
  "sf-mail-structure": {
    "actions-label": "Azioni di blocco: {title}",
    "actionsLabel": "Azioni di blocco: {title}",
    "add-text": "Aggiungere un blocco",
    "addText": "Aggiungere un blocco",
    "delete-text": "Rimuovi",
    "deleteText": "Rimuovi",
    "down-text": "Spostati verso il basso",
    "downText": "Spostati verso il basso",
    "duplicate-text": "Duplicato",
    "duplicateText": "Duplicato",
    "empty-heading": "Aggiungere il primo blocco",
    "emptyHeading": "Aggiungere il primo blocco",
    "empty-text": "Intestazioni, testo, pulsanti, prodotti e molto altro sono nella Libreria.",
    "emptyText": "Intestazioni, testo, pulsanti, prodotti e molto altro sono nella Libreria.",
    "list-label": "Email",
    "listLabel": "Email",
    "pinned-text": "L'intestazione e il piè di pagina sono appuntati: non possono essere spostati, eliminati o duplicati - solo scambiati.",
    "pinnedText": "L'intestazione e il piè di pagina sono appuntati: non possono essere spostati, eliminati o duplicati - solo scambiati.",
    "replace-text": "Cambia la variante...",
    "replaceText": "Cambia la variante...",
    "settings-text": "Impostazioni e-mail",
    "settingsText": "Impostazioni e-mail",
    "up-text": "Spostati",
    "upText": "Spostati"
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
  }
};
  const registra = () => SF.language.registerAll('it', testi);
  if (window.SF?.language) registra();
  else window.addEventListener('sf-loader-init', registra, {once: true});
})();
