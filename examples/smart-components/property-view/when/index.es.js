// El host de esta página responde a record.load con el registro y acepta los valores recibidos sin modificarlos.
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "customer-8",
  "collection": "shop.orders",
  "revision": 1,
  "label": "S. L. «Menaje de barrio»",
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
          "label": "Comprador",
          "columns": 2,
          "fields": [
            {
              "key": "type",
              "label": "Modalidad de compra",
              "propertyType": "choice",
              "width": "half",
              "value": "contract",
              "options": [
                {
                  "value": "retail",
                  "label": "Minorista"
                },
                {
                  "value": "contract",
                  "label": "Con contrato"
                }
              ]
            },
            {
              "key": "contract",
              "label": "Número de contrato",
              "propertyType": "string",
              "width": "half",
              "value": "C-118",
              "when": {
                "visible": {
                  "field": "type",
                  "op": "eq",
                  "value": "contract"
                },
                "required": {
                  "field": "type",
                  "op": "eq",
                  "value": "contract"
                }
              }
            },
            {
              "key": "valid_until",
              "label": "Contrato vigente hasta",
              "propertyType": "date",
              "width": "half",
              "value": "2027-03-31",
              "when": {
                "visible": {
                  "field": "type",
                  "op": "eq",
                  "value": "contract"
                }
              }
            },
            {
              "key": "discount",
              "label": "Descuento, %",
              "propertyType": "number",
              "width": "half",
              "value": 5,
              "when": {
                "enabled": {
                  "field": "type",
                  "op": "eq",
                  "value": "contract"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};

const initialize = async () => {
  await customElements.whenDefined('sf-view-properties');
  const view = document.querySelector('#property-view-when');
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
