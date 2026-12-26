// Cette page héberge sf-view-properties. Elle répond à record.load avec la fiche ci-dessous et demande confirmation si l’enregistrement affecte d’autres fiches.
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "product-17",
  "collection": "shop.products",
  "revision": 1,
  "label": "Bouilloire « Nord »",
  "actions": [
    "record.edit"
  ],
  "sections": [
    {
      "key": "main",
      "label": "Général",
      "groups": [
        {
          "key": "main",
          "label": "Produit",
          "columns": 2,
          "fields": [
            {
              "key": "title",
              "label": "Nom",
              "propertyType": "string",
              "width": "half",
              "value": "Bouilloire « Nord »"
            },
            {
              "key": "type",
              "label": "Type de produit",
              "propertyType": "choice",
              "width": "half",
              "value": "kettle",
              "options": [
                {
                  "value": "kettle",
                  "label": "Bouilloires"
                },
                {
                  "value": "pan",
                  "label": "Casseroles"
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
        return {answer: 'refused', reason: 'confirm_required', confirm: {summary: 'Le type changera aussi pour 12 variantes de ce produit', digest: 'type-digest-1'}};
      }
      if (intent === 'group.save' || intent === 'record.save') return take(payload?.values);
      return {answer: 'unavailable', reason: 'unknown-intent'};
    },
  });
};

initialize();
