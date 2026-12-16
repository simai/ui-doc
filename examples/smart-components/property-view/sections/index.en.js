// sf-view-properties owns no data: this page is its host. It answers
// record.load with the record below and keeps three sections, some of them rare.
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
          "key": "address",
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
              "label": "Street address",
              "propertyType": "string",
              "width": "half",
              "value": "Baumana St., 12"
            },
            {
              "key": "apartment",
              "label": "Apartment",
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
      "label": "History",
      "groups": [
        {
          "key": "dates",
          "label": "Dates",
          "columns": 2,
          "fields": [
            {
              "key": "created",
              "label": "Created",
              "propertyType": "date",
              "width": "half",
              "value": "2026-11-12",
              "readonly": true
            },
            {
              "key": "paid_at",
              "label": "Paid",
              "propertyType": "date",
              "width": "half",
              "value": "2026-11-12",
              "readonly": true
            }
          ]
        },
        {
          "key": "tech",
          "label": "Internal details",
          "columns": 2,
          "fields": [
            {
              "key": "source",
              "label": "Source",
              "propertyType": "string",
              "width": "half",
              "value": "Website cart"
            },
            {
              "key": "utm",
              "label": "Campaign tag",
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
