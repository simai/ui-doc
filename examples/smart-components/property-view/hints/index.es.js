// El host de esta página responde a record.load con el registro y acepta los valores recibidos sin modificarlos.
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "settings",
  "collection": "shop.orders",
  "revision": 1,
  "label": "Configuración de la tienda",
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
          "label": "Finalizar compra",
          "columns": 2,
          "fields": [
            {
              "key": "min_total",
              "label": "Importe mínimo del pedido, ₽",
              "propertyType": "number",
              "width": "half",
              "value": 500,
              "hint": "El cliente no podrá tramitar pedidos por un importe inferior."
            },
            {
              "key": "reserve",
              "label": "Reserva de existencias, horas",
              "propertyType": "number",
              "width": "half",
              "value": 24,
              "hint": "Cuánto tiempo se reserva el producto mientras se espera el pago, antes de volver a ponerlo a la venta."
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
