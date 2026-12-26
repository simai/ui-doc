// sf-view-properties owns no data: this page is its host. It answers
// record.load with the record below and pages through a long reference list for field.options.
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "store-3",
  "collection": "shop.orders",
  "revision": 1,
  "label": "East Warehouse",
  "actions": [
    "record.edit"
  ],
  "sections": [
    {
      "key": "main",
      "label": "General",
      "groups": [
        {
          "key": "main",
          "label": "Warehouse",
          "columns": 2,
          "fields": [
            {
              "key": "kind",
              "label": "Warehouse type",
              "propertyType": "lookup",
              "width": "half",
              "value": {
                "value": "own",
                "label": "Company-owned"
              },
              "options": [
                {
                  "value": "own",
                  "label": "Company-owned"
                },
                {
                  "value": "partner",
                  "label": "Partner-operated"
                },
                {
                  "value": "pickup",
                  "label": "Pickup location"
                }
              ]
            },
            {
              "key": "region",
              "label": "Region",
              "propertyType": "lookup",
              "width": "half",
              "value": {
                "value": "r3",
                "label": "Tatarstan"
              },
              "source": "regions"
            },
            {
              "key": "tags",
              "label": "Stored goods",
              "propertyType": "lookup",
              "width": "full",
              "value": [
                {
                  "value": "kitchen",
                  "label": "Kitchen"
                },
                {
                  "value": "garden",
                  "label": "Garden"
                }
              ],
              "multiple": true,
              "options": [
                {
                  "value": "kitchen",
                  "label": "Kitchen"
                },
                {
                  "value": "garden",
                  "label": "Garden"
                },
                {
                  "value": "textile",
                  "label": "Textiles"
                },
                {
                  "value": "tools",
                  "label": "Tools"
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
const regions = ["Moscow", "St. Petersburg", "Tatarstan", "Sverdlovsk Oblast", "Novosibirsk Oblast", "Krasnodar Krai", "Nizhny Novgorod Oblast", "Samara Oblast", "Rostov Oblast", "Bashkortostan", "Perm Krai", "Voronezh Oblast"].map((label, index) => ({value: `r${index + 1}`, label}));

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
