customElements.whenDefined('sf-icon').then(() => {
  SF.language.register('sf-icon', 'de', {
    count: {
      one: '{count} ungelesene Nachricht',
      other: '{count} ungelesene Nachrichten'
    },
    dot: 'Neuer Inhalt'
  });
});
