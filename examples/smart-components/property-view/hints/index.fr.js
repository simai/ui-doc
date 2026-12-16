// Cette page héberge sf-view-properties. Elle répond à record.load avec la fiche ci-dessous et conserve les valeurs reçues.
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "settings",
  "collection": "shop.orders",
  "revision": 1,
  "label": "Paramètres de la boutique",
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
          "label": "Validation de la commande",
          "columns": 2,
          "fields": [
            {
              "key": "min_total",
              "label": "Montant minimal de la commande, €",
              "propertyType": "number",
              "width": "half",
              "value": 500,
              "hint": "En dessous de ce montant, le panier ne peut pas être validé."
            },
            {
              "key": "reserve",
              "label": "Durée de réservation en heures",
              "propertyType": "number",
              "width": "half",
              "value": 24,
              "hint": "Durée de réservation avant remise en vente d’un article non payé."
            }
          ]
        }
      ]
    }
  ]
};

const initialize = async () => {
  await customElements.whenDefined('sf-view-properties');
  const view = document.querySelector('#property-view-hints');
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
