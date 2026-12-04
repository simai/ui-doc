// sf-view-properties owns no data: this page is its host. It answers
// record.load com o registro abaixo e páginas através de uma longa lista de referência para field.options.
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "store-3",
  "collection": "shop.orders",
  "revision": 1,
  "label": "Depósito Leste",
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
          "label": "Depósito",
          "columns": 2,
          "fields": [
            {
              "key": "kind",
              "label": "Tipo de depósito",
              "propertyType": "lookup",
              "width": "half",
              "value": {
                "value": "own",
                "label": "Próprio"
              },
              "options": [
                {
                  "value": "own",
                  "label": "Próprio"
                },
                {
                  "value": "partner",
                  "label": "Parceiro"
                },
                {
                  "value": "pickup",
                  "label": "Ponto de retirada"
                }
              ]
            },
            {
              "key": "region",
              "label": "Região",
              "propertyType": "lookup",
              "width": "half",
              "value": {
                "value": "r3",
                "label": "São Paulo"
              },
              "source": "regions"
            },
            {
              "key": "tags",
              "label": "Produtos armazenados",
              "propertyType": "lookup",
              "width": "full",
              "value": [
                {
                  "value": "kitchen",
                  "label": "Cozinha"
                },
                {
                  "value": "garden",
                  "label": "Jardim"
                }
              ],
              "multiple": true,
              "options": [
                {
                  "value": "kitchen",
                  "label": "Cozinha"
                },
                {
                  "value": "garden",
                  "label": "Jardim"
                },
                {
                  "value": "textile",
                  "label": "Têxteis"
                },
                {
                  "value": "tools",
                  "label": "Ferramentas"
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
const regions = ["São Paulo", "Rio de Janeiro", "São Paulo", "Minas Gerais", "Paraná", "Bahia", "Santa Catarina", "Ceará", "Pernambuco", "Goiás", "Espírito Santo", "Rio Grande do Sul"].map((label, index) => ({value: `r${index + 1}`, label}));

const initialize = async () => {
  await customElements.whenDefined('sf-view-properties');
  const view = document.querySelector('#property-view-lookup');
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
    capabilities: ["field-options"],
    async raise(intent, payload) {
      if (intent === 'record.load') return {answer: 'applied', record: copy(record)};
      if (intent === 'field.options') {
        const found = regions.filter((item) => item.label.toLowerCase().includes(String(payload?.search ?? '').toLowerCase()));
        const start = Number(payload?.cursor ?? 0);
        const items = found.slice(start, start + 5);
        const next = start + 5 < found.length ? String(start + 5) : null;
        return {answer: 'applied', options_page: {items, next_cursor: next, total: found.length}};
      }
      if (intent === 'group.save' || intent === 'record.save') return take(payload?.values);
      return {answer: 'unavailable', reason: 'unknown-intent'};
    },
  });
};

initialize();
