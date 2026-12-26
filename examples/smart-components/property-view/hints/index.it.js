// Questa pagina ospita sf-view-properties. Risponde a record.load con la scheda riportata sotto e conserva i valori ricevuti.
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "settings",
  "collection": "shop.orders",
  "revision": 1,
  "label": "Impostazioni del negozio",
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
          "label": "Conferma dell’ordine",
          "columns": 2,
          "fields": [
            {
              "key": "min_total",
              "label": "Importo minimo dell’ordine, €",
              "propertyType": "number",
              "width": "half",
              "value": 500,
              "hint": "Al di sotto di questo importo non è possibile completare l’ordine."
            },
            {
              "key": "reserve",
              "label": "Durata della prenotazione in ore",
              "propertyType": "number",
              "width": "half",
              "value": 24,
              "hint": "Tempo prima di rimettere in vendita un articolo non pagato."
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
