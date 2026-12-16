// Etichette italiane dei componenti nella dimostrazione.
(() => {
  const testi = {
  "sf-chat-interlocutor": {
    "assistant-text": "Assistente",
    "button-label": "Assistente: {title}",
    "change-text": "Cambiare assistente inizia una nuova conversazione",
    "group-knowledge-text": "Assistenti della Knowledge Base",
    "group-own-text": "I miei assistenti",
    "menu-label": "Scegli un assistente",
    "search-empty-text": "Nessun risultato",
    "search-placeholder": "Cerca un assistente"
  },
  "sf-menu-context": {
    "close": "Chiudi",
    "back": "Indietro",
    "on": "Attivo",
    "off": "Disattivo",
    "selected": "{count} selezionati"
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
