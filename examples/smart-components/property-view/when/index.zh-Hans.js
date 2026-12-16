// 宿主应用提供条件规则并接收修改后的字段值。
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "customer-8",
  "collection": "shop.orders",
  "revision": 1,
  "label": "邻家厨具有限公司",
  "actions": [
    "record.edit"
  ],
  "sections": [
    {
      "key": "main",
      "label": "常规",
      "groups": [
        {
          "key": "main",
          "label": "买家",
          "columns": 2,
          "fields": [
            {
              "key": "type",
              "label": "采购方式",
              "propertyType": "choice",
              "width": "half",
              "value": "contract",
              "options": [
                {
                  "value": "retail",
                  "label": "零售"
                },
                {
                  "value": "contract",
                  "label": "按合同采购"
                }
              ]
            },
            {
              "key": "contract",
              "label": "合同编号",
              "propertyType": "string",
              "width": "half",
              "value": "D-118",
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
              "label": "合同有效期至",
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
              "label": "折扣（%）",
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
  if (!window.SF?.language) {
    await new Promise(resolve => window.addEventListener('sf-loader-init', resolve, {once: true}));
  }
  const template = document.querySelector('#property-view-template');
  if (!template) return;
  await new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.onload = resolve;
    script.onerror = () => reject(new Error('无法加载记录详情的简体中文词条'));
    script.src = new URL('../overview/assets/view-properties.zh-Hans.js', document.baseURI).href;
    document.head.append(script);
  });
  template.replaceWith(template.content.cloneNode(true));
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
