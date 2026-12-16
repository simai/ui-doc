// sf-view-properties는 데이터를 소유하지 않습니다. 이 페이지가 호스트이며
// record.load에 아래 레코드로 응답하고 받은 값을 그대로 사용합니다.
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "settings",
  "collection": "shop.orders",
  "revision": 1,
  "label": "상점 설정",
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
          "label": "주문 및 결제",
          "columns": 2,
          "fields": [
            {
              "key": "min_total",
              "label": "최소 주문 금액, 원",
              "propertyType": "number",
              "width": "half",
              "value": 500,
              "hint": "구매자가 더 작은 금액으로 지불할 수 없습니다.."
            },
            {
              "key": "reserve",
              "label": "상품명 : 시계, 시계",
              "propertyType": "number",
              "width": "half",
              "value": 24,
              "hint": "얼마나 많은 상품이 다시 판매되기 전에 지불을 기다리고 있습니다.."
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
