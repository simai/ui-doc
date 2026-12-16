// sf-view-properties는 데이터를 소유하지 않습니다. 이 페이지가 호스트이며 record.load에 아래
// 레코드로 응답합니다. 거의 쓰지 않는 섹션을 포함해 세 섹션을 관리합니다.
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
    },
    {
      "key": "delivery",
      "label": "배송",
      "groups": [
        {
          "key": "address",
          "label": "주소",
          "columns": 2,
          "fields": [
            {
              "key": "city",
              "label": "도시",
              "propertyType": "string",
              "width": "half",
              "value": "카잔"
            },
            {
              "key": "street",
              "label": "거리와 집",
              "propertyType": "string",
              "width": "half",
              "value": "바우마나, 12"
            },
            {
              "key": "apartment",
              "label": "아파트",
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
      "label": "기록",
      "groups": [
        {
          "key": "dates",
          "label": "날짜",
          "columns": 2,
          "fields": [
            {
              "key": "created",
              "label": "창조된",
              "propertyType": "date",
              "width": "half",
              "value": "2026-11-12",
              "readonly": true
            },
            {
              "key": "paid_at",
              "label": "결제 완료",
              "propertyType": "date",
              "width": "half",
              "value": "2026-11-12",
              "readonly": true
            }
          ]
        },
        {
          "key": "tech",
          "label": "공무원",
          "columns": 2,
          "fields": [
            {
              "key": "source",
              "label": "소스",
              "propertyType": "string",
              "width": "half",
              "value": "웹사이트, 카지노사이트"
            },
            {
              "key": "utm",
              "label": "캠페인 표지판",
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
