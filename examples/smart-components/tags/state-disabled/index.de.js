customElements.whenDefined('sf-tag').then(() => {
  SF.language.register('sf-tag', 'de', {
    "remove": "Entfernen",
    "remove-named": "{label} entfernen",
    "more": {
      "one": "{n} weiteres Tag: {names}",
      "other": "{n} weitere Tags: {names}"
    },
    "position": "{label}, {position} von {total}. Drücken Sie Entfernen."
  });
});
