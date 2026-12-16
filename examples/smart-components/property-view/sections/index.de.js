// Diese Seite ist die Anwendung zu sf-view-properties und verwaltet dessen Daten.
// Auf record.load liefert sie den Datensatz mit drei Abschnitten. Einige davon werden selten benötigt.
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "order-1042",
  "collection": "shop.orders",
  "revision": 1,
  "label": "Bestellung Nr. 1042",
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
          "label": "Bestellung",
          "columns": 2,
          "fields": [
            {
              "key": "number",
              "label": "Nummer",
              "propertyType": "string",
              "width": "half",
              "value": "1042",
              "readonly": true
            },
            {
              "key": "status",
              "label": "Status",
              "propertyType": "choice",
              "width": "half",
              "value": "paid",
              "options": [
                {
                  "value": "new",
                  "label": "Neu"
                },
                {
                  "value": "paid",
                  "label": "Bezahlt"
                },
                {
                  "value": "sent",
                  "label": "Versandt"
                }
              ]
            },
            {
              "key": "customer",
              "label": "Kundin",
              "propertyType": "string",
              "width": "half",
              "value": "Anna Petrowa"
            },
            {
              "key": "phone",
              "label": "Telefon",
              "propertyType": "string",
              "width": "half",
              "value": "+7 900 123-45-67"
            },
            {
              "key": "comment",
              "label": "Anmerkung",
              "propertyType": "text",
              "width": "full",
              "value": "Eine Stunde vor der Lieferung anrufen"
            }
          ]
        }
      ]
    },
    {
      "key": "delivery",
      "label": "Zustellung",
      "groups": [
        {
          "key": "address",
          "label": "Adresse",
          "columns": 2,
          "fields": [
            {
              "key": "city",
              "label": "Stadt",
              "propertyType": "string",
              "width": "half",
              "value": "Kasan"
            },
            {
              "key": "street",
              "label": "Straße und Hausnummer",
              "propertyType": "string",
              "width": "half",
              "value": "Baumanstraße 12"
            },
            {
              "key": "apartment",
              "label": "Wohnung",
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
      "label": "Verlauf",
      "groups": [
        {
          "key": "dates",
          "label": "Datumsangaben",
          "columns": 2,
          "fields": [
            {
              "key": "created",
              "label": "Erstellt am",
              "propertyType": "date",
              "width": "half",
              "value": "2026-11-12",
              "readonly": true
            },
            {
              "key": "paid_at",
              "label": "Bezahlt",
              "propertyType": "date",
              "width": "half",
              "value": "2026-11-12",
              "readonly": true
            }
          ]
        },
        {
          "key": "tech",
          "label": "Interne Angaben",
          "columns": 2,
          "fields": [
            {
              "key": "source",
              "label": "Quelle",
              "propertyType": "string",
              "width": "half",
              "value": "Website, Warenkorb"
            },
            {
              "key": "utm",
              "label": "Kampagnenkennzeichnung",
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
