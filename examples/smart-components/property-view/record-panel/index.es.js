// El host devuelve el registro con record.load. La página se encarga de cerrar el panel.
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "order-1042",
  "collection": "shop.orders",
  "revision": 1,
  "label": "Pedido n.º 1042",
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
          "label": "Pedido",
          "columns": 2,
          "fields": [
            {
              "key": "number",
              "label": "Número",
              "propertyType": "string",
              "width": "half",
              "value": "1042",
              "readonly": true
            },
            {
              "key": "status",
              "label": "Estado",
              "propertyType": "choice",
              "width": "half",
              "value": "paid",
              "options": [
                {
                  "value": "new",
                  "label": "Nuevo"
                },
                {
                  "value": "paid",
                  "label": "Pagado"
                },
                {
                  "value": "sent",
                  "label": "Enviado"
                }
              ]
            },
            {
              "key": "customer",
              "label": "Comprador",
              "propertyType": "string",
              "width": "half",
              "value": "Ana Petrova"
            },
            {
              "key": "phone",
              "label": "Teléfono",
              "propertyType": "string",
              "width": "half",
              "value": "+7 900 123-45-67"
            },
            {
              "key": "comment",
              "label": "Comentario",
              "propertyType": "text",
              "width": "full",
              "value": "Llamar una hora antes de la entrega"
            }
          ]
        }
      ]
    },
    {
      "key": "delivery",
      "label": "Entrega",
      "groups": [
        {
          "key": "delivery",
          "label": "Dirección",
          "columns": 2,
          "fields": [
            {
              "key": "city",
              "label": "Ciudad",
              "propertyType": "string",
              "width": "half",
              "value": "Kazán"
            },
            {
              "key": "street",
              "label": "Calle",
              "propertyType": "string",
              "width": "half",
              "value": "Bauman, 1"
            },
            {
              "key": "date",
              "label": "Fecha de entrega",
              "propertyType": "string",
              "width": "half",
              "value": "24 de noviembre"
            },
            {
              "key": "courier",
              "label": "Repartidor",
              "propertyType": "string",
              "width": "half",
              "value": "Serguéi Ivánov"
            }
          ]
        }
      ]
    },
    {
      "key": "payment",
      "label": "Pago",
      "groups": [
        {
          "key": "payment",
          "label": "Pago",
          "columns": 2,
          "fields": [
            {
              "key": "method",
              "label": "Método",
              "propertyType": "string",
              "width": "half",
              "value": "Tarjeta en línea"
            },
            {
              "key": "total",
              "label": "Importe",
              "propertyType": "string",
              "width": "half",
              "value": "12 400 ₽"
            },
            {
              "key": "paid",
              "label": "Pagado",
              "propertyType": "string",
              "width": "half",
              "value": "21 de noviembre"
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
  // La estrella solicita el cambio. La página guarda los favoritos y responde con favourite.
  view.addEventListener('sf-property-view-favourite', (event) => {
    view.favourite = Boolean(event.detail.favourite);
  });
  view.addEventListener('sf-property-view-close', (event) => {
    if (event.detail.unsaved_fields > 0 && !window.confirm('Cerrar? Se perderán los cambios.')) return;
    view.hidden = true;
    document.querySelector('#property-view-record-panel-reopen').hidden = false;
  });
  document.querySelector('#property-view-record-panel-reopen').addEventListener('click', (event) => {
    view.hidden = false;
    event.currentTarget.hidden = true;
  });
};

initialize();
