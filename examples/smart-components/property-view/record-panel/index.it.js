// Questa pagina ospita sf-view-properties. Risponde a record.load con la scheda riportata sotto e gestisce la chiusura del pannello.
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
          "key": "delivery",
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
              "label": "Via",
              "propertyType": "string",
              "width": "half",
              "value": "della Stazione, 1"
            },
            {
              "key": "date",
              "label": "Data di consegna",
              "propertyType": "string",
              "width": "half",
              "value": "24 novembre"
            },
            {
              "key": "courier",
              "label": "Corriere",
              "propertyType": "string",
              "width": "half",
              "value": "Sergio Martini"
            }
          ]
        }
      ]
    },
    {
      "key": "payment",
      "label": "Pagamento",
      "groups": [
        {
          "key": "payment",
          "label": "Pagamento",
          "columns": 2,
          "fields": [
            {
              "key": "method",
              "label": "Metodo di pagamento",
              "propertyType": "string",
              "width": "half",
              "value": "Carta online"
            },
            {
              "key": "total",
              "label": "Importo",
              "propertyType": "string",
              "width": "half",
              "value": "12 400 €"
            },
            {
              "key": "paid",
              "label": "Pagato",
              "propertyType": "string",
              "width": "half",
              "value": "21 novembre"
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
  // La stella invia la richiesta. La pagina conserva i preferiti e risponde impostando favourite.
  view.addEventListener('sf-property-view-favourite', (event) => {
    view.favourite = Boolean(event.detail.favourite);
  });
  view.addEventListener('sf-property-view-close', (event) => {
    if (event.detail.unsaved_fields > 0 && !window.confirm('Chiudere? Le modifiche inserite andranno perse.')) return;
    view.hidden = true;
    document.querySelector('#property-view-record-panel-reopen').hidden = false;
  });
  document.querySelector('#property-view-record-panel-reopen').addEventListener('click', (event) => {
    view.hidden = false;
    event.currentTarget.hidden = true;
  });
};

initialize();
