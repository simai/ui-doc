// Cette page héberge sf-view-properties. Elle renvoie la fiche à record.load et pagine la longue liste d’options demandée par field.options.
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "store-3",
  "collection": "shop.orders",
  "revision": 1,
  "label": "Entrepôt « Est »",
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
          "label": "Entrepôt",
          "columns": 2,
          "fields": [
            {
              "key": "kind",
              "label": "Type d’entrepôt",
              "propertyType": "lookup",
              "width": "half",
              "value": {
                "value": "own",
                "label": "En propre"
              },
              "options": [
                {
                  "value": "own",
                  "label": "En propre"
                },
                {
                  "value": "partner",
                  "label": "Partenaire"
                },
                {
                  "value": "pickup",
                  "label": "Point de retrait"
                }
              ]
            },
            {
              "key": "region",
              "label": "Région",
              "propertyType": "lookup",
              "width": "half",
              "value": {
                "value": "r3",
                "label": "Bretagne"
              },
              "source": "regions"
            },
            {
              "key": "tags",
              "label": "Marchandises stockées",
              "propertyType": "lookup",
              "width": "full",
              "value": [
                {
                  "value": "kitchen",
                  "label": "Cuisine"
                },
                {
                  "value": "garden",
                  "label": "Jardin"
                }
              ],
              "multiple": true,
              "options": [
                {
                  "value": "kitchen",
                  "label": "Cuisine"
                },
                {
                  "value": "garden",
                  "label": "Jardin"
                },
                {
                  "value": "textile",
                  "label": "Textile"
                },
                {
                  "value": "tools",
                  "label": "Outils"
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
const regions = ["Paris", "Lyon", "Bretagne", "Île-de-France", "Normandie", "Occitanie", "Grand Est", "Pays de la Loire", "Nouvelle-Aquitaine", "Corse", "Hauts-de-France", "Centre-Val de Loire"].map((label, index) => ({value: `r${index + 1}`, label}));

const initialize = async () => {
  await customElements.whenDefined('sf-view-properties');
  const view = document.querySelector('#property-view-lookup');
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
    capabilities: ["field-options"],
    async raise(intent, payload) {
      if (intent === 'record.load') return {answer: 'applied', record: copy(record)};
      if (intent === 'field.options') {
        const found = regions.filter((item) => item.label.toLowerCase().includes(String(payload?.search ?? '').toLowerCase()));
        const start = Number(payload?.cursor ?? 0);
        const items = found.slice(start, start + 5);
        const next = start + 5 < found.length ? String(start + 5) : null;
        return {answer: 'applied', options_page: {items, next_cursor: next, total: found.length}};
      }
      if (intent === 'group.save' || intent === 'record.save') return take(payload?.values);
      return {answer: 'unavailable', reason: 'unknown-intent'};
    },
  });
};

initialize();
