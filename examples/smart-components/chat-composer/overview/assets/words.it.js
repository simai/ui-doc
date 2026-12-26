// Etichette italiane dei componenti nella dimostrazione.
(() => {
  const testi = {
  "sf-chat-composer": {
    "attach-label": "Allega un file",
    "bad-type-text": "questo tipo di file non è supportato",
    "busy-files-text": "Un messaggio con i file può essere inviato una volta che la risposta arriva",
    "busy-text": "Attendere la risposta o smettere di aspettare",
    "count-text": "{count} di {max}",
    "drop-text": "Drop da allegare",
    "field-label": "Messaggio",
    "hint-text": "Invio per inviare, Maiusc+Invio per andare a capo",
    "placeholder-text": "Scrivi una domanda",
    "queue-hint-text": "Inserisci per inviare dopo la risposta, Maiusc+Invio per una nuova riga",
    "queue-label": "Invia dopo la risposta",
    "send-label": "Invia",
    "size-b-text": "{n} B",
    "size-gb-text": "{n} GB",
    "size-kb-text": "{n} KB",
    "size-mb-text": "{n} MB",
    "stop-label": "Interrompi l’attesa",
    "too-big-text": "Il file è più grande di {size}",
    "too-long-text": "Il messaggio è più lungo di {max} caratteri",
    "too-many-text": {
      "one": "puoi allegare solo {max} file",
      "other": "puoi allegare fino a {max} file"
    }
  }
};
  const registra = () => SF.language.registerAll('it', testi);
  if (window.SF?.language) registra();
  else window.addEventListener('sf-loader-init', registra, {once: true});
})();
