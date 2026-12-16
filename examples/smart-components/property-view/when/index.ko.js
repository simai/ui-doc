// sf-view-properties는 데이터를 소유하지 않습니다. 이 페이지가 호스트이며
// record.load에 아래 레코드로 응답하고 받은 값을 그대로 사용합니다.
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "customer-8",
  "collection": "shop.orders",
  "revision": 1,
  "label": "집에서 ‘배우’»",
  "actions": [
    "record.edit"
  ],
  "sections": [
    {
      "key": "main",
      "label": "전반적인",
      "groups": [
        {
          "key": "main",
          "label": "구매자",
          "columns": 2,
          "fields": [
            {
              "key": "type",
              "label": "어떻게 구매하는가",
              "propertyType": "choice",
              "width": "half",
              "value": "contract",
              "options": [
                {
                  "value": "retail",
                  "label": "차이점"
                },
                {
                  "value": "contract",
                  "label": "계약에 따라"
                }
              ]
            },
            {
              "key": "contract",
              "label": "계약 번호",
              "propertyType": "string",
              "width": "half",
              "value": "계약-118",
              "when": {
                "visible": {
                  "field": "type",
                  "op": "eq",
                  "value": "contract"
                },
                "required": {
                  "field": "type",
                  "op": "eq",
                  "value": "contract"
                }
              }
            },
            {
              "key": "valid_until",
              "label": "계약은 현재까지 진행됩니다.",
              "propertyType": "date",
              "width": "half",
              "value": "2027-03-31",
              "when": {
                "visible": {
                  "field": "type",
                  "op": "eq",
                  "value": "contract"
                }
              }
            },
            {
              "key": "discount",
              "label": "할인, %",
              "propertyType": "number",
              "width": "half",
              "value": 5,
              "when": {
                "enabled": {
                  "field": "type",
                  "op": "eq",
                  "value": "contract"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};

const initialize = async () => {
  await customElements.whenDefined('sf-view-properties');
  const view = document.querySelector('#property-view-when');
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
