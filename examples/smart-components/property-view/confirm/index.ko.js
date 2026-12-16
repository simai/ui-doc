// sf-view-properties는 데이터를 소유하지 않습니다. 이 페이지가 호스트입니다. record.load에 아래
// 레코드로 응답하고 다른 레코드에도 영향을 주는 저장에서는 확인을 요청합니다.
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "product-17",
  "collection": "shop.products",
  "revision": 1,
  "label": "북풍 주전자»",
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
          "label": "상품",
          "columns": 2,
          "fields": [
            {
              "key": "title",
              "label": "이름",
              "propertyType": "string",
              "width": "half",
              "value": "북풍 주전자»"
            },
            {
              "key": "type",
              "label": "상품의 종류",
              "propertyType": "choice",
              "width": "half",
              "value": "kettle",
              "options": [
                {
                  "value": "kettle",
                  "label": "주전자"
                },
                {
                  "value": "pan",
                  "label": "카스트리"
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};

const initialize = async () => {
  await customElements.whenDefined('sf-view-properties');
  const view = document.querySelector('#property-view-confirm');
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
      if (intent === 'group.save' && payload?.confirm !== 'type-digest-1') {
        return {answer: 'refused', reason: 'confirm_required', confirm: {summary: '상품의 종류도 바뀌고 12 이 제품의 옵션', digest: 'type-digest-1'}};
      }
      if (intent === 'group.save' || intent === 'record.save') return take(payload?.values);
      return {answer: 'unavailable', reason: 'unknown-intent'};
    },
  });
};

initialize();
