// Cette page héberge sf-view-properties. Elle répond à record.load avec la fiche ci-dessous et prend en charge la fermeture du panneau.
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
          "key": "delivery",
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
              "label": "Rue",
              "propertyType": "string",
              "width": "half",
              "value": "de la Gare, 1"
            },
            {
              "key": "date",
              "label": "Date de livraison",
              "propertyType": "string",
              "width": "half",
              "value": "24 novembre"
            },
            {
              "key": "courier",
              "label": "Livreur",
              "propertyType": "string",
              "width": "half",
              "value": "Serge Martin"
            }
          ]
        }
      ]
    },
    {
      "key": "payment",
      "label": "Paiement",
      "groups": [
        {
          "key": "payment",
          "label": "Paiement",
          "columns": 2,
          "fields": [
            {
              "key": "method",
              "label": "Moyen de paiement",
              "propertyType": "string",
              "width": "half",
              "value": "Carte en ligne"
            },
            {
              "key": "total",
              "label": "Montant",
              "propertyType": "string",
              "width": "half",
              "value": "12 400 €"
            },
            {
              "key": "paid",
              "label": "Payée",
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
  // L’étoile transmet la demande. La page conserve les favoris et répond en définissant favourite.
  view.addEventListener('sf-property-view-favourite', (event) => {
    view.favourite = Boolean(event.detail.favourite);
  });
  view.addEventListener('sf-property-view-close', (event) => {
    if (event.detail.unsaved_fields > 0 && !window.confirm('Fermer ? Les modifications saisies seront perdues.')) return;
    view.hidden = true;
    document.querySelector('#property-view-record-panel-reopen').hidden = false;
  });
  document.querySelector('#property-view-record-panel-reopen').addEventListener('click', (event) => {
    view.hidden = false;
    event.currentTarget.hidden = true;
  });
};

initialize();
