// Diese Seite ist die Anwendung zu sf-view-properties und verwaltet dessen Daten.
// Auf record.load liefert sie den Datensatz. Geänderte Werte übernimmt sie unverändert.
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "settings",
  "collection": "shop.orders",
  "revision": 1,
  "label": "Shopeinstellungen",
  "actions": [
    "record.edit"
  ],
  "sections": [
    {
      "key": "main",
      "label": "Allgemein",
      "groups": [
        {
          "key": "main",
          "label": "Bestellvorgang",
          "columns": 2,
          "fields": [
            {
              "key": "min_total",
              "label": "Mindestbestellwert, €",
              "propertyType": "number",
              "width": "half",
              "value": 500,
              "hint": "Mit einem geringeren Warenkorbwert kann die Bestellung nicht abgeschlossen werden."
            },
            {
              "key": "reserve",
              "label": "Reservierungsdauer in Stunden",
              "propertyType": "number",
              "width": "half",
              "value": 24,
              "hint": "So lange bleibt der Artikel bis zur Zahlung reserviert und steht danach wieder zum Verkauf."
            }
          ]
        }
      ]
    }
  ]
};

const initialize = async () => {
  await customElements.whenDefined('sf-view-properties');
  const view = document.querySelector('#property-view-hints');
  if (!view || view.dataset.exampleReady === 'true') return;
  view.dataset.exampleReady = 'true';
  const take = (values = {}) => {
    for (const section of record.sections) for (const group of section.groups) for (const field of group.fields) {
      if (field.key in values) field.value = values[field.key];
    }
    record.revision += 1;
    return {answer: 'applied', record: copy(record)};
  };
  view.setHostPort({
    version: '1.14.0',
    capabilities: [],
    async raise(intent, payload) {
      if (intent === 'record.load') return {answer: 'applied', record: copy(record)};
      if (intent === 'group.save' || intent === 'record.save') return take(payload?.values);
      return {answer: 'unavailable', reason: 'unknown-intent'};
    },
  });
};

initialize();
