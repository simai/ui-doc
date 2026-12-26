// El host devuelve el registro en record.load y pagina el directorio de opciones de field.options.
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "store-3",
  "collection": "shop.orders",
  "revision": 1,
  "label": "Almacén «Este»",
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
          "label": "Almacén",
          "columns": 2,
          "fields": [
            {
              "key": "kind",
              "label": "Tipo de almacén",
              "propertyType": "lookup",
              "width": "half",
              "value": {
                "value": "own",
                "label": "Personal"
              },
              "options": [
                {
                  "value": "own",
                  "label": "Personal"
                },
                {
                  "value": "partner",
                  "label": "De un socio"
                },
                {
                  "value": "pickup",
                  "label": "Punto de recogida"
                }
              ]
            },
            {
              "key": "region",
              "label": "Región",
              "propertyType": "lookup",
              "width": "half",
              "value": {
                "value": "r3",
                "label": "Tartaristán"
              },
              "source": "regions"
            },
            {
              "key": "tags",
              "label": "Inventario",
              "propertyType": "lookup",
              "width": "full",
              "value": [
                {
                  "value": "kitchen",
                  "label": "Cocina"
                },
                {
                  "value": "garden",
                  "label": "Jardín"
                }
              ],
              "multiple": true,
              "options": [
                {
                  "value": "kitchen",
                  "label": "Cocina"
                },
                {
                  "value": "garden",
                  "label": "Jardín"
                },
                {
                  "value": "textile",
                  "label": "Textiles"
                },
                {
                  "value": "tools",
                  "label": "Herramientas"
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
const regions = ["Moscú", "San Petersburgo", "Tartaristán", "Región de Sverdlovsk", "Región de Novosibirsk", "Territorio de Krasnodar", "Región de Nizhni Nóvgorod", "Región de Samara", "Región de Rostov", "Bashkortostán", "Territorio de Perm", "Región de Vorónezh"].map((label, index) => ({value: `r${index + 1}`, label}));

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
