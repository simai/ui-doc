(() => {
  const messages = {
    "sf-chat-composer": {
      "attach-label": "Datei anhängen",
      "bad-type-text": "Dieser Dateityp wird nicht unterstützt",
      "busy-files-text": "Nachrichten mit Anhängen können nach der Antwort gesendet werden",
      "busy-text": "Warten Sie auf die Antwort oder beenden Sie das Warten",
      "count-text": "{count} von {max}",
      "drop-text": "Zum Anhängen hier ablegen",
      "field-label": "Nachricht",
      "hint-text": "Enter zum Senden, Umschalt+Enter für eine neue Zeile",
      "placeholder-text": "Stellen Sie eine Frage",
      "queue-hint-text": "Enter zum Senden nach der Antwort, Umschalt+Enter für eine neue Zeile",
      "queue-label": "Nach der Antwort senden",
      "send-label": "Senden",
      "size-b-text": "{n} B",
      "size-gb-text": "{n} GB",
      "size-kb-text": "{n} KB",
      "size-mb-text": "{n} MB",
      "stop-label": "Warten beenden",
      "too-big-text": "Die Datei ist größer als {size}",
      "too-long-text": "Die Nachricht ist länger als {max} Zeichen",
      "too-many-text": {
        "one": "Sie können nur {max} Datei anhängen",
        "other": "Sie können bis zu {max} Dateien anhängen"
      }
    }
  };
  const register = () => SF.language.registerAll("de", messages);
  if (window.SF?.language) register();
  else window.addEventListener("sf-loader-init", register, {once: true});
})();
