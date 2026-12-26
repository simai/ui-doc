(async () => {
  await customElements.whenDefined('sf-button');
  document.querySelector('#many-views').menu = [
    'Alle Produkte', 'Meine Entwürfe', 'Nicht vorrätig', 'Novemberangebote', 'Neuheiten', 'Über 20 €', 'Ohne Foto', 'Ohne Beschreibung', 'Teekannen und Geschirr',
  ].map((text, index) => ({id: 'v' + index, text}));
})();
