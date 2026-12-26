customElements.whenDefined('sf-time').then(() => {
  SF.language.register('sf-time', 'de', {
    "date-at": "{date} um {time}",
    "just-now": "gerade eben",
    "yesterday-at": "{day}, {time}",
    "zone-europe-moscow": "Moskau"
  });
});

// Ohne now zählt das Element relativ zur Uhr der lesenden Person.
// Die relative Angabe wird jede Minute aktualisiert.
const time = document.querySelector('#time-live');
if (time && !time.getAttribute('datetime')) time.setAttribute('datetime', new Date().toISOString());
