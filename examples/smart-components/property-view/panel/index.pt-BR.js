// sf-view-properties owns no data: this page is its host. It answers
// record.load com o registro abaixo e deixa fechando o painel para a página.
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
    }
  ]
};

const initialize = async () => {
  await customElements.whenDefined('sf-view-properties');
  const view = document.querySelector('#property-view-panel');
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
  view.addEventListener('sf-property-view-close', (event) => {
    if (event.detail.unsaved_fields > 0 && !window.confirm('Fechar? Os dados que você inseriu serão perdidos.')) return;
    view.hidden = true;
    document.querySelector('#property-view-panel-reopen').hidden = false;
  });
  document.querySelector('#property-view-panel-reopen').addEventListener('click', (event) => {
    view.hidden = false;
    event.currentTarget.hidden = true;
  });
};

initialize();
