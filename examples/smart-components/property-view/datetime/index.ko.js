// sf-view-properties는 데이터를 소유하지 않습니다. 이 페이지가 호스트이며 record.load에 아래
// 레코드로 응답하고 반환된 ISO 8601 날짜·시간 값을 그대로 받습니다.
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "promo-5",
  "collection": "shop.orders",
  "revision": 1,
  "label": "블랙 금요일",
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
          "label": "주식 기간",
          "columns": 2,
          "fields": [
            {
              "key": "starts",
              "label": "시작",
              "propertyType": "datetime",
              "width": "half",
              "value": "2026-11-27T09:00:00+03:00"
            },
            {
              "key": "ends",
              "label": "끝내기",
              "propertyType": "datetime",
              "width": "half",
              "value": "2026-11-30T23:59:00+03:00"
            }
          ]
        }
      ]
    }
  ]
};

const initialize = async () => {
  await customElements.whenDefined('sf-view-properties');
  const view = document.querySelector('#property-view-datetime');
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
