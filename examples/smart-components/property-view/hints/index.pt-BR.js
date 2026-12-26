// sf-view-properties owns no data: this page is its host. It answers
// record.load com o registro abaixo e leva os valores como eles são.
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "settings",
  "collection": "shop.orders",
  "revision": 1,
  "label": "Configurações da loja",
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
          "label": "Finalização do pedido",
          "columns": 2,
          "fields": [
            {
              "key": "min_total",
              "label": "Valor mínimo do pedido, R$",
              "propertyType": "number",
              "width": "half",
              "value": 500,
              "hint": "O cliente só pode finalizar a compra quando o carrinho atingir esse valor."
            },
            {
              "key": "reserve",
              "label": "Reserva de estoque em horas",
              "propertyType": "number",
              "width": "half",
              "value": 24,
              "hint": "Tempo de espera pelo pagamento antes de o produto voltar a ficar disponível."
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
