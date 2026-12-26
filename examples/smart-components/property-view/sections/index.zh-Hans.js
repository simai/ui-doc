// 记录包含三个分区，部分字段默认折叠。
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "order-1042",
  "collection": "shop.orders",
  "revision": 1,
  "label": "订单 1042",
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
          "label": "订单",
          "columns": 2,
          "fields": [
            {
              "key": "number",
              "label": "编号",
              "propertyType": "string",
              "width": "half",
              "value": "1042",
              "readonly": true
            },
            {
              "key": "status",
              "label": "状态",
              "propertyType": "choice",
              "width": "half",
              "value": "paid",
              "options": [
                {
                  "value": "new",
                  "label": "新订单"
                },
                {
                  "value": "paid",
                  "label": "已付款"
                },
                {
                  "value": "sent",
                  "label": "已发货"
                }
              ]
            },
            {
              "key": "customer",
              "label": "买家",
              "propertyType": "string",
              "width": "half",
              "value": "林晓"
            },
            {
              "key": "phone",
              "label": "电话",
              "propertyType": "string",
              "width": "half",
              "value": "+86 138 0000 0000"
            },
            {
              "key": "comment",
              "label": "备注",
              "propertyType": "text",
              "width": "full",
              "value": "请在送达前一小时致电"
            }
          ]
        }
      ]
    },
    {
      "key": "delivery",
      "label": "配送",
      "groups": [
        {
          "key": "address",
          "label": "地址",
          "columns": 2,
          "fields": [
            {
              "key": "city",
              "label": "城市",
              "propertyType": "string",
              "width": "half",
              "value": "喀山"
            },
            {
              "key": "street",
              "label": "街道和门牌号",
              "propertyType": "string",
              "width": "half",
              "value": "鲍曼街12号"
            },
            {
              "key": "apartment",
              "label": "房号",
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
      "label": "历史记录",
      "groups": [
        {
          "key": "dates",
          "label": "日期",
          "columns": 2,
          "fields": [
            {
              "key": "created",
              "label": "创建日期",
              "propertyType": "date",
              "width": "half",
              "value": "2026-11-12",
              "readonly": true
            },
            {
              "key": "paid_at",
              "label": "已付款",
              "propertyType": "date",
              "width": "half",
              "value": "2026-11-12",
              "readonly": true
            }
          ]
        },
        {
          "key": "tech",
          "label": "内部信息",
          "columns": 2,
          "fields": [
            {
              "key": "source",
              "label": "来源",
              "propertyType": "string",
              "width": "half",
              "value": "网站、购物车"
            },
            {
              "key": "utm",
              "label": "营销活动标签",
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
