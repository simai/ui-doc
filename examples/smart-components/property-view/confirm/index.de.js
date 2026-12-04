// Diese Seite ist die Anwendung zu sf-view-properties und verwaltet dessen Daten.
// Auf record.load liefert sie den Datensatz und fordert eine Bestätigung an, wenn die Änderung weitere Datensätze betrifft.
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "product-17",
  "collection": "shop.products",
  "revision": 1,
  "label": "Wasserkocher »Nord«",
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
          "label": "Produkt",
          "columns": 2,
          "fields": [
            {
              "key": "title",
              "label": "Name",
              "propertyType": "string",
              "width": "half",
              "value": "Wasserkocher »Nord«"
            },
            {
              "key": "type",
              "label": "Produkttyp",
              "propertyType": "choice",
              "width": "half",
              "value": "kettle",
              "options": [
                {
                  "value": "kettle",
                  "label": "Wasserkocher"
                },
                {
                  "value": "pan",
                  "label": "Kochtöpfe"
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};

const initialize = async () => {
  await customElements.whenDefined('sf-view-properties');
  const view = document.querySelector('#property-view-confirm');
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
      if (intent === 'group.save' && payload?.confirm !== 'type-digest-1') {
        return {answer: 'refused', reason: 'confirm_required', confirm: {summary: 'Der Produkttyp ändert sich auch bei 12 Varianten dieses Produkts.', digest: 'type-digest-1'}};
      }
      if (intent === 'group.save' || intent === 'record.save') return take(payload?.values);
      return {answer: 'unavailable', reason: 'unknown-intent'};
    },
  });
};

initialize();
