// Diese Seite ist die Anwendung zu sf-view-properties und verwaltet dessen Daten.
// Auf record.load liefert sie den Datensatz. field.options liefert seitenweise Einträge aus einer langen Liste.
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "store-3",
  "collection": "shop.orders",
  "revision": 1,
  "label": "Lager »Ost«",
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
          "label": "Lager",
          "columns": 2,
          "fields": [
            {
              "key": "kind",
              "label": "Lagertyp",
              "propertyType": "lookup",
              "width": "half",
              "value": {
                "value": "own",
                "label": "Eigenes Lager"
              },
              "options": [
                {
                  "value": "own",
                  "label": "Eigenes Lager"
                },
                {
                  "value": "partner",
                  "label": "Partnerlager"
                },
                {
                  "value": "pickup",
                  "label": "Abholstelle"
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
              "label": "Lagerbestand",
              "propertyType": "lookup",
              "width": "full",
              "value": [
                {
                  "value": "kitchen",
                  "label": "Küchenbedarf"
                },
                {
                  "value": "garden",
                  "label": "Gartenbedarf"
                }
              ],
              "multiple": true,
              "options": [
                {
                  "value": "kitchen",
                  "label": "Küchenbedarf"
                },
                {
                  "value": "garden",
                  "label": "Gartenbedarf"
                },
                {
                  "value": "textile",
                  "label": "Textilien"
                },
                {
                  "value": "tools",
                  "label": "Werkzeug"
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
const regions = ["Moskau", "Sankt Petersburg", "Tatarstan", "Oblast Swerdlowsk", "Oblast Nowosibirsk", "Region Krasnodar", "Oblast Nischni Nowgorod", "Oblast Samara", "Oblast Rostow", "Baschkortostan", "Region Perm", "Oblast Woronesch"].map((label, index) => ({value: `r${index + 1}`, label}));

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
