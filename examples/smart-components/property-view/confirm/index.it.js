// Questa pagina ospita sf-view-properties. Risponde a record.load con la scheda riportata sotto e chiede conferma se il salvataggio modifica altre schede.
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "product-17",
  "collection": "shop.products",
  "revision": 1,
  "label": "Bollitore «Nord»",
  "actions": [
    "record.edit"
  ],
  "sections": [
    {
      "key": "main",
      "label": "Generale",
      "groups": [
        {
          "key": "main",
          "label": "Prodotto",
          "columns": 2,
          "fields": [
            {
              "key": "title",
              "label": "Nome",
              "propertyType": "string",
              "width": "half",
              "value": "Bollitore «Nord»"
            },
            {
              "key": "type",
              "label": "Tipo di prodotto",
              "propertyType": "choice",
              "width": "half",
              "value": "kettle",
              "options": [
                {
                  "value": "kettle",
                  "label": "Bollitori"
                },
                {
                  "value": "pan",
                  "label": "Pentole"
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
        return {answer: 'refused', reason: 'confirm_required', confirm: {summary: 'Il tipo cambierà anche per 12 varianti di questo prodotto', digest: 'type-digest-1'}};
      }
      if (intent === 'group.save' || intent === 'record.save') return take(payload?.values);
      return {answer: 'unavailable', reason: 'unknown-intent'};
    },
  });
};

initialize();
