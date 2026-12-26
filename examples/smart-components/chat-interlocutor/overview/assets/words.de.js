(() => {
  const messages = {
    "sf-chat-interlocutor": {
      "assistant-text": "Assistent",
      "button-label": "Assistent: {title}",
      "change-text": "Mit einem anderen Assistenten beginnt ein neues Gespräch",
      "group-knowledge-text": "Assistenten für Wissensdatenbanken",
      "group-own-text": "Meine Assistenten",
      "menu-label": "Assistenten auswählen",
      "search-empty-text": "Keine Ergebnisse",
      "search-placeholder": "Assistenten suchen"
    },
    "sf-menu-context": {
      "close": "Schließen",
      "back": "Zurück",
      "on": "An",
      "off": "Aus",
      "selected": "{count} ausgewählt"
    },
    "sf-dropdown": {
      "inherited": "Geerbt",
      "reset": "Geerbten Wert wiederherstellen",
      "described": "Geerbter Wert: {value}",
      "search": "Suchen",
      "empty": "Nicht ausgewählt",
      "value-missing": "Wählen Sie eine Option",
      "help": "Mehr zu: {label}",
      "nothing-found": "Nichts gefunden"
    }
  };
  const register = () => SF.language.registerAll("de", messages);
  if (window.SF?.language) register();
  else window.addEventListener("sf-loader-init", register, {once: true});
})();
