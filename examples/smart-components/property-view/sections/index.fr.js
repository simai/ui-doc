// Cette page héberge sf-view-properties. Elle fournit la fiche et conserve trois rubriques, dont certaines sont peu utilisées.
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "order-1042",
  "collection": "shop.orders",
  "revision": 1,
  "label": "Commande № 1042",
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
          "label": "Commande",
          "columns": 2,
          "fields": [
            {
              "key": "number",
              "label": "Numéro",
              "propertyType": "string",
              "width": "half",
              "value": "1042",
              "readonly": true
            },
            {
              "key": "status",
              "label": "Statut",
              "propertyType": "choice",
              "width": "half",
              "value": "paid",
              "options": [
                {
                  "value": "new",
                  "label": "Nouvelle"
                },
                {
                  "value": "paid",
                  "label": "Payée"
                },
                {
                  "value": "sent",
                  "label": "Expédiée"
                }
              ]
            },
            {
              "key": "customer",
              "label": "Client",
              "propertyType": "string",
              "width": "half",
              "value": "Anne Dupont"
            },
            {
              "key": "phone",
              "label": "Téléphone",
              "propertyType": "string",
              "width": "half",
              "value": "+7 900 123-45-67"
            },
            {
              "key": "comment",
              "label": "Commentaire",
              "propertyType": "text",
              "width": "full",
              "value": "Appeler une heure avant la livraison"
            }
          ]
        }
      ]
    },
    {
      "key": "delivery",
      "label": "Livraison",
      "groups": [
        {
          "key": "address",
          "label": "Adresse",
          "columns": 2,
          "fields": [
            {
              "key": "city",
              "label": "Ville",
              "propertyType": "string",
              "width": "half",
              "value": "Rennes"
            },
            {
              "key": "street",
              "label": "Numéro et rue",
              "propertyType": "string",
              "width": "half",
              "value": "rue de la Gare, 12"
            },
            {
              "key": "apartment",
              "label": "Appartement",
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
      "label": "Historique",
      "groups": [
        {
          "key": "dates",
          "label": "Dates",
          "columns": 2,
          "fields": [
            {
              "key": "created",
              "label": "Créé",
              "propertyType": "date",
              "width": "half",
              "value": "2026-11-12",
              "readonly": true
            },
            {
              "key": "paid_at",
              "label": "Payée",
              "propertyType": "date",
              "width": "half",
              "value": "2026-11-12",
              "readonly": true
            }
          ]
        },
        {
          "key": "tech",
          "label": "Informations internes",
          "columns": 2,
          "fields": [
            {
              "key": "source",
              "label": "Source",
              "propertyType": "string",
              "width": "half",
              "value": "Site, panier"
            },
            {
              "key": "utm",
              "label": "Identifiant de campagne",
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
