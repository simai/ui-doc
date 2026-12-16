// sf-view-properties owns no data: this page is its host. It answers
// record.load com o registro abaixo e mantém três seções, algumas delas raras.
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "order-1042",
  "collection": "shop.orders",
  "revision": 1,
  "label": "Pedido № 1042",
  "actions": [
    "record.edit"
  ],
  "sections": [
    {
      "key": "main",
      "label": "Geral.",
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
              "label": "Status",
              "propertyType": "choice",
              "width": "half",
              "value": "paid",
              "options": [
                {
                  "value": "new",
                  "label": "Novo"
                },
                {
                  "value": "paid",
                  "label": "Pago"
                },
                {
                  "value": "sent",
                  "label": "Enviado"
                }
              ]
            },
            {
              "key": "customer",
              "label": "Cliente",
              "propertyType": "string",
              "width": "half",
              "value": "Ana Pereira"
            },
            {
              "key": "phone",
              "label": "Telefone",
              "propertyType": "string",
              "width": "half",
              "value": "+7 900 123-45-67"
            },
            {
              "key": "comment",
              "label": "Comentário",
              "propertyType": "text",
              "width": "full",
              "value": "Ligar uma hora antes da entrega"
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
          "label": "Endereço",
          "columns": 2,
          "fields": [
            {
              "key": "city",
              "label": "Cidade",
              "propertyType": "string",
              "width": "half",
              "value": "Campinas"
            },
            {
              "key": "street",
              "label": "Rua e número",
              "propertyType": "string",
              "width": "half",
              "value": "Rua das Flores, 12"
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
      "label": "Histórico",
      "groups": [
        {
          "key": "dates",
          "label": "Datas",
          "columns": 2,
          "fields": [
            {
              "key": "created",
              "label": "Criado em",
              "propertyType": "date",
              "width": "half",
              "value": "2026-11-12",
              "readonly": true
            },
            {
              "key": "paid_at",
              "label": "Pago",
              "propertyType": "date",
              "width": "half",
              "value": "2026-11-12",
              "readonly": true
            }
          ]
        },
        {
          "key": "tech",
          "label": "Dados internos",
          "columns": 2,
          "fields": [
            {
              "key": "source",
              "label": "Origem",
              "propertyType": "string",
              "width": "half",
              "value": "Site, carrinho"
            },
            {
              "key": "utm",
              "label": "Identificador da campanha",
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
