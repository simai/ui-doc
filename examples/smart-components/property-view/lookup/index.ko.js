// sf-view-properties는 데이터를 소유하지 않습니다. 이 페이지가 호스트이며 record.load에 아래
// 레코드로 응답하고 field.options의 긴 참조 목록을 페이지로 나눠 반환합니다.
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "store-3",
  "collection": "shop.orders",
  "revision": 1,
  "label": "창고 > 동부»",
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
          "label": "창고",
          "columns": 2,
          "fields": [
            {
              "key": "kind",
              "label": "창고의 종류",
              "propertyType": "lookup",
              "width": "half",
              "value": {
                "value": "own",
                "label": "자신의"
              },
              "options": [
                {
                  "value": "own",
                  "label": "자신의"
                },
                {
                  "value": "partner",
                  "label": "파트너"
                },
                {
                  "value": "pickup",
                  "label": "방문 수령"
                }
              ]
            },
            {
              "key": "region",
              "label": "지역",
              "propertyType": "lookup",
              "width": "half",
              "value": {
                "value": "r3",
                "label": "타타르스탄"
              },
              "source": "regions"
            },
            {
              "key": "tags",
              "label": "무엇을 보관하는가",
              "propertyType": "lookup",
              "width": "full",
              "value": [
                {
                  "value": "kitchen",
                  "label": "부엌"
                },
                {
                  "value": "garden",
                  "label": "정원"
                }
              ],
              "multiple": true,
              "options": [
                {
                  "value": "kitchen",
                  "label": "부엌"
                },
                {
                  "value": "garden",
                  "label": "정원"
                },
                {
                  "value": "textile",
                  "label": "텍스트"
                },
                {
                  "value": "tools",
                  "label": "도구"
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
const regions = ["모스크바", "세인트 페테르부르크", "타타르스탄", "스버드로프 지역", "뉴시베리아 지역", "크라스노다르크 끝", "낮은 지역", "사마르야 지역", "로스토프 지역", "바카라", "페르마 끝", "포로네즈 지역"].map((label, index) => ({value: `r${index + 1}`, label}));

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
