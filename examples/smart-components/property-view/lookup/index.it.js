// Questa pagina ospita sf-view-properties. Restituisce la scheda a record.load e suddivide in pagine il lungo elenco di opzioni richiesto da field.options.
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "store-3",
  "collection": "shop.orders",
  "revision": 1,
  "label": "Magazzino «Est»",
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
          "label": "Magazzino",
          "columns": 2,
          "fields": [
            {
              "key": "kind",
              "label": "Tipo di magazzino",
              "propertyType": "lookup",
              "width": "half",
              "value": {
                "value": "own",
                "label": "Di proprietà"
              },
              "options": [
                {
                  "value": "own",
                  "label": "Di proprietà"
                },
                {
                  "value": "partner",
                  "label": "Convenzionato"
                },
                {
                  "value": "pickup",
                  "label": "Punto di ritiro"
                }
              ]
            },
            {
              "key": "region",
              "label": "Regione",
              "propertyType": "lookup",
              "width": "half",
              "value": {
                "value": "r3",
                "label": "Toscana"
              },
              "source": "regions"
            },
            {
              "key": "tags",
              "label": "Merci in deposito",
              "propertyType": "lookup",
              "width": "full",
              "value": [
                {
                  "value": "kitchen",
                  "label": "Cucina"
                },
                {
                  "value": "garden",
                  "label": "Giardino"
                }
              ],
              "multiple": true,
              "options": [
                {
                  "value": "kitchen",
                  "label": "Cucina"
                },
                {
                  "value": "garden",
                  "label": "Giardino"
                },
                {
                  "value": "textile",
                  "label": "Tessili"
                },
                {
                  "value": "tools",
                  "label": "Attrezzi"
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
const regions = ["Milano", "Torino", "Toscana", "Lombardia", "Emilia-Romagna", "Lazio", "Veneto", "Piemonte", "Puglia", "Sardegna", "Liguria", "Marche"].map((label, index) => ({value: `r${index + 1}`, label}));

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
