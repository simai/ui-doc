// sf-view-properties는 데이터를 소유하지 않습니다. 이 페이지가 호스트이며 record.load에
// 아래 레코드로 응답합니다. 패널을 닫는 동작은 페이지에서 처리합니다.
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "order-1042",
  "collection": "shop.orders",
  "revision": 1,
  "label": "주문 № 1042",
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
          "label": "주문",
          "columns": 2,
          "fields": [
            {
              "key": "number",
              "label": "숫자",
              "propertyType": "string",
              "width": "half",
              "value": "1042",
              "readonly": true
            },
            {
              "key": "status",
              "label": "상태",
              "propertyType": "choice",
              "width": "half",
              "value": "paid",
              "options": [
                {
                  "value": "new",
                  "label": "신규"
                },
                {
                  "value": "paid",
                  "label": "결제 완료"
                },
                {
                  "value": "sent",
                  "label": "발송됨"
                }
              ]
            },
            {
              "key": "customer",
              "label": "구매자",
              "propertyType": "string",
              "width": "half",
              "value": "안나 페트로바"
            },
            {
              "key": "phone",
              "label": "휴대전화",
              "propertyType": "string",
              "width": "half",
              "value": "+82 10-1234-5678"
            },
            {
              "key": "comment",
              "label": "코멘트",
              "propertyType": "text",
              "width": "full",
              "value": "배달 시간 전에 전화 주세요."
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
    if (event.detail.unsaved_fields > 0 && !window.confirm('닫기? 입력은 보관되지 않습니다.')) return;
    view.hidden = true;
    document.querySelector('#property-view-panel-reopen').hidden = false;
  });
  document.querySelector('#property-view-panel-reopen').addEventListener('click', (event) => {
    view.hidden = false;
    event.currentTarget.hidden = true;
  });
};

initialize();
