// sf-view-properties owns no data: this page is its host. It answers
// record.load with the record below and leaves closing the panel to the page.
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "order-1042",
  "collection": "shop.orders",
  "revision": 1,
  "label": "Order #1042",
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
          "label": "Order",
          "columns": 2,
          "fields": [
            {
              "key": "number",
              "label": "Number",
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
                  "label": "New"
                },
                {
                  "value": "paid",
                  "label": "Paid"
                },
                {
                  "value": "sent",
                  "label": "Shipped"
                }
              ]
            },
            {
              "key": "customer",
              "label": "Customer",
              "propertyType": "string",
              "width": "half",
              "value": "Anna Petrova"
            },
            {
              "key": "phone",
              "label": "Phone",
              "propertyType": "string",
              "width": "half",
              "value": "+1 202-555-0100"
            },
            {
              "key": "comment",
              "label": "Comment",
              "propertyType": "text",
              "width": "full",
              "value": "Call an hour before delivery"
            }
          ]
        }
      ]
    },
    {
      "key": "delivery",
      "label": "Delivery",
      "groups": [
        {
          "key": "delivery",
          "label": "Address",
          "columns": 2,
          "fields": [
            {
              "key": "city",
              "label": "City",
              "propertyType": "string",
              "width": "half",
              "value": "Kazan"
            },
            {
              "key": "street",
              "label": "Street",
              "propertyType": "string",
              "width": "half",
              "value": "Baumana, 1"
            },
            {
              "key": "date",
              "label": "Delivery date",
              "propertyType": "string",
              "width": "half",
              "value": "November 24"
            },
            {
              "key": "courier",
              "label": "Courier",
              "propertyType": "string",
              "width": "half",
              "value": "Sergey Ivanov"
            }
          ]
        }
      ]
    },
    {
      "key": "payment",
      "label": "Payment",
      "groups": [
        {
          "key": "payment",
          "label": "Payment",
          "columns": 2,
          "fields": [
            {
              "key": "method",
              "label": "Method",
              "propertyType": "string",
              "width": "half",
              "value": "Online card payment"
            },
            {
              "key": "total",
              "label": "Amount",
              "propertyType": "string",
              "width": "half",
              "value": "RUB 12,400"
            },
            {
              "key": "paid",
              "label": "Paid",
              "propertyType": "string",
              "width": "half",
              "value": "November 21"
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
  // The star asks; the page keeps favourites and answers by setting favourite.
  view.addEventListener('sf-property-view-favourite', (event) => {
    view.favourite = Boolean(event.detail.favourite);
  });
  view.addEventListener('sf-property-view-close', (event) => {
    if (event.detail.unsaved_fields > 0 && !window.confirm('Close? Your changes will be lost.')) return;
    view.hidden = true;
    document.querySelector('#property-view-record-panel-reopen').hidden = false;
  });
  document.querySelector('#property-view-record-panel-reopen').addEventListener('click', (event) => {
    view.hidden = false;
    event.currentTarget.hidden = true;
  });
};

initialize();
