(() => {
  const messages = {
    "sf-mail-canvas": {
      "frame-label": "E-Mail-Vorschau",
      "frameLabel": "E-Mail-Vorschau",
      "layer-label": "Bearbeitungsebene über der E-Mail",
      "layerLabel": "Bearbeitungsebene über der E-Mail",
      "preview-label": "Vorschau",
      "previewLabel": "Vorschau",
      "stale-text": "Die Vorschau ist veraltet. Korrigieren Sie den Fehler in den Feldern.",
      "staleText": "Die Vorschau ist veraltet. Korrigieren Sie den Fehler in den Feldern.",
      "weight-text": "Das E-Mail-HTML ist {bytes} KB groß. Die Warnung erscheint ab {max} KB. Gmail kürzt E-Mails ab etwa 102 KB, zuerst geht der Fußbereich verloren.",
      "weightText": "Das E-Mail-HTML ist {bytes} KB groß. Die Warnung erscheint ab {max} KB. Gmail kürzt E-Mails ab etwa 102 KB, zuerst geht der Fußbereich verloren.",
      "widths-label": "E-Mail-Breite",
      "widthsLabel": "E-Mail-Breite"
    },
    "sf-segmented": {
      "dark": "Dunkel",
      "group": "Design",
      "light": "Hell",
      "system": "System",
      "value-missing": "Wählen Sie eine Option."
    },
    "sf-editor-overlay": {
      "picked": "„{label}“ wird verschoben. Pfeiltasten wählen die Position, Enter legt ab, Escape bricht ab.",
      "cancelled": "Verschieben abgebrochen.",
      "tree": "Seitenstruktur",
      "toolbar": "Aktionen",
      "insert": "Einfügen",
      "insert-at": "In „{slot}“ an Position {index} einfügen",
      "position": "{index} von {total}",
      "selected": "Ausgewählt: {label}",
      "editing": "„{label}“ wird bearbeitet. Enter speichert, Escape bricht ab.",
      "more": "Weitere Aktionen",
      "insert-after": "Nach „{label}“ einfügen",
      "dropped": "„{label}“ verschoben. {place}."
    }
  };
  const register = () => SF.language.registerAll("de", messages);
  if (window.SF?.language) register();
  else window.addEventListener("sf-loader-init", register, {once: true});
})();
