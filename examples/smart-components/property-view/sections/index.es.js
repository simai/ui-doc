// El host devuelve el registro en record.load y conserva tres secciones, algunas de uso ocasional.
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
          "key": "address",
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
              "label": "Calle y número",
              "propertyType": "string",
              "width": "half",
              "value": "c/. Bauman, 12"
            },
            {
              "key": "apartment",
              "label": "Apartamento",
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
      "label": "Historial",
      "groups": [
        {
          "key": "dates",
          "label": "Fechas",
          "columns": 2,
          "fields": [
            {
              "key": "created",
              "label": "Creado",
              "propertyType": "date",
              "width": "half",
              "value": "2026-11-12",
              "readonly": true
            },
            {
              "key": "paid_at",
              "label": "Pagado",
              "propertyType": "date",
              "width": "half",
              "value": "2026-11-12",
              "readonly": true
            }
          ]
        },
        {
          "key": "tech",
          "label": "Datos internos",
          "columns": 2,
          "fields": [
            {
              "key": "source",
              "label": "Origen",
              "propertyType": "string",
              "width": "half",
              "value": "Sitio web, carrito"
            },
            {
              "key": "utm",
              "label": "Etiqueta de la campaña",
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
