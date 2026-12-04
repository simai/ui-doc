customElements.whenDefined('sf-avatar').then(() => {
  SF.language.register('sf-avatar', 'de', {
    "aria-label": "Avatar",
    "status-online": "online",
    "status-away": "abwesend",
    "status-offline": "offline"
  });
  SF.language.register('sf-badge', 'de', {
    "count": {
      "one": "{count} ungelesene Nachricht",
      "other": "{count} ungelesene Nachrichten"
    },
    "dot": "Neuer Inhalt"
  });
});
