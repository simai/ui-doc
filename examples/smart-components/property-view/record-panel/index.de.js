// Diese Seite ist die Anwendung zu sf-view-properties und verwaltet dessen Daten.
// Auf record.load liefert sie den Datensatz. Die Seite entscheidet, ob sie das Panel schließt.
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
          "key": "delivery",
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
              "label": "Straße",
              "propertyType": "string",
              "width": "half",
              "value": "Baumanstraße 1"
            },
            {
              "key": "date",
              "label": "Lieferdatum",
              "propertyType": "string",
              "width": "half",
              "value": "24. November"
            },
            {
              "key": "courier",
              "label": "Kurier",
              "propertyType": "string",
              "width": "half",
              "value": "Sergej Iwanow"
            }
          ]
        }
      ]
    },
    {
      "key": "payment",
      "label": "Zahlung",
      "groups": [
        {
          "key": "payment",
          "label": "Zahlung",
          "columns": 2,
          "fields": [
            {
              "key": "method",
              "label": "Zahlungsart",
              "propertyType": "string",
              "width": "half",
              "value": "Online per Karte"
            },
            {
              "key": "total",
              "label": "Betrag",
              "propertyType": "string",
              "width": "half",
              "value": "12.400 €"
            },
            {
              "key": "paid",
              "label": "Bezahlt",
              "propertyType": "string",
              "width": "half",
              "value": "21. November"
            }
          ]
        }
      ]
    }
  ]
};

const initialize = async () => {
  await customElements.whenDefined('sf-view-properties');
  const view = document.querySelector('#property-view-record-panel');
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
  // Der Stern meldet die gewünschte Änderung. Die Seite verwaltet Favoriten und setzt favourite als Antwort.
  view.addEventListener('sf-property-view-favourite', (event) => {
    view.favourite = Boolean(event.detail.favourite);
  });
  view.addEventListener('sf-property-view-close', (event) => {
    if (event.detail.unsaved_fields > 0 && !window.confirm('Schließen? Die Eingaben werden nicht gespeichert.')) return;
    view.hidden = true;
    document.querySelector('#property-view-record-panel-reopen').hidden = false;
  });
  document.querySelector('#property-view-record-panel-reopen').addEventListener('click', (event) => {
    view.hidden = false;
    event.currentTarget.hidden = true;
  });
};

initialize();
