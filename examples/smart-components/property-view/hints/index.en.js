// sf-view-properties owns no data: this page is its host. It answers
// record.load with the record below and takes the values as they are.
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "settings",
  "collection": "shop.orders",
  "revision": 1,
  "label": "Store settings",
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
          "label": "Checkout",
          "columns": 2,
          "fields": [
            {
              "key": "min_total",
              "label": "Minimum order amount, RUB",
              "propertyType": "number",
              "width": "half",
              "value": 500,
              "hint": "Customers can only check out when their cart meets this minimum."
            },
            {
              "key": "reserve",
              "label": "Reservation period, hours",
              "propertyType": "number",
              "width": "half",
              "value": 24,
              "hint": "How long an item stays reserved for payment before it goes back on sale."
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
