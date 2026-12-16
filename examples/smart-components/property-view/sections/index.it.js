// Questa pagina ospita sf-view-properties. Fornisce la scheda e conserva tre sezioni, alcune delle quali sono usate di rado.
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "order-1042",
  "collection": "shop.orders",
  "revision": 1,
  "label": "Ordine № 1042",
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
          "label": "Ordine",
          "columns": 2,
          "fields": [
            {
              "key": "number",
              "label": "Numero",
              "propertyType": "string",
              "width": "half",
              "value": "1042",
              "readonly": true
            },
            {
              "key": "status",
              "label": "Stato",
              "propertyType": "choice",
              "width": "half",
              "value": "paid",
              "options": [
                {
                  "value": "new",
                  "label": "Nuovo"
                },
                {
                  "value": "paid",
                  "label": "Pagato"
                },
                {
                  "value": "sent",
                  "label": "Spedito"
                }
              ]
            },
            {
              "key": "customer",
              "label": "Cliente",
              "propertyType": "string",
              "width": "half",
              "value": "Anna Rossi"
            },
            {
              "key": "phone",
              "label": "Telefono",
              "propertyType": "string",
              "width": "half",
              "value": "+7 900 123-45-67"
            },
            {
              "key": "comment",
              "label": "Commento",
              "propertyType": "text",
              "width": "full",
              "value": "Telefonare un’ora prima della consegna"
            }
          ]
        }
      ]
    },
    {
      "key": "delivery",
      "label": "Consegna",
      "groups": [
        {
          "key": "address",
          "label": "Indirizzo",
          "columns": 2,
          "fields": [
            {
              "key": "city",
              "label": "Città",
              "propertyType": "string",
              "width": "half",
              "value": "Bologna"
            },
            {
              "key": "street",
              "label": "Indirizzo e numero civico",
              "propertyType": "string",
              "width": "half",
              "value": "via della Stazione, 12"
            },
            {
              "key": "apartment",
              "label": "Appartamento",
              "propertyType": "string",
              "width": "half",
              "value": "34",
              "rare": true
            }
          ]
        }
      ]
    },
    {
      "key": "history",
      "label": "Cronologia",
      "groups": [
        {
          "key": "dates",
          "label": "Date",
          "columns": 2,
          "fields": [
            {
              "key": "created",
              "label": "Creato",
              "propertyType": "date",
              "width": "half",
              "value": "2026-11-12",
              "readonly": true
            },
            {
              "key": "paid_at",
              "label": "Pagato",
              "propertyType": "date",
              "width": "half",
              "value": "2026-11-12",
              "readonly": true
            }
          ]
        },
        {
          "key": "tech",
          "label": "Informazioni interne",
          "columns": 2,
          "fields": [
            {
              "key": "source",
              "label": "Origine",
              "propertyType": "string",
              "width": "half",
              "value": "Sito, carrello"
            },
            {
              "key": "utm",
              "label": "ID della campagna",
              "propertyType": "string",
              "width": "half",
              "value": "autumn-sale"
            }
          ],
          "rare": true
        }
      ]
    }
  ]
};

const initialize = async () => {
  await customElements.whenDefined('sf-view-properties');
  const view = document.querySelector('#property-view-sections');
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
