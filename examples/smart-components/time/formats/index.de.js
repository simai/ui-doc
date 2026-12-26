customElements.whenDefined('sf-time').then(() => {
  SF.language.register('sf-time', 'de', {
    "date-at": "{date} um {time}",
    "just-now": "gerade eben",
    "yesterday-at": "{day}, {time}",
    "zone-europe-moscow": "Moskau"
  });
});
