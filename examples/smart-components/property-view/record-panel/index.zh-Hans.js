// 宿主页面管理面板的关闭、重新打开和收藏状态。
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
          "key": "delivery",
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
              "label": "街道",
              "propertyType": "string",
              "width": "half",
              "value": "鲍曼街1号"
            },
            {
              "key": "date",
              "label": "配送日期",
              "propertyType": "string",
              "width": "half",
              "value": "11月24日"
            },
            {
              "key": "courier",
              "label": "快递",
              "propertyType": "string",
              "width": "half",
              "value": "谢尔盖·伊万诺夫"
            }
          ]
        }
      ]
    },
    {
      "key": "payment",
      "label": "付款",
      "groups": [
        {
          "key": "payment",
          "label": "付款",
          "columns": 2,
          "fields": [
            {
              "key": "method",
              "label": "方式",
              "propertyType": "string",
              "width": "half",
              "value": "在线银行卡支付"
            },
            {
              "key": "total",
              "label": "金额",
              "propertyType": "string",
              "width": "half",
              "value": "12,400 卢布"
            },
            {
              "key": "paid",
              "label": "已付款",
              "propertyType": "string",
              "width": "half",
              "value": "11月21日"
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
  const view = document.querySelector('#property-view-record-panel');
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
  view.addEventListener('sf-property-view-favourite', (event) => {
    view.favourite = Boolean(event.detail.favourite);
  });
  view.addEventListener('sf-property-view-close', (event) => {
    if (event.detail.unsaved_fields > 0 && !window.confirm('要关闭吗？已输入的内容将不会保存。')) return;
    view.hidden = true;
    document.querySelector('#property-view-record-panel-reopen').hidden = false;
  });
  document.querySelector('#property-view-record-panel-reopen').addEventListener('click', (event) => {
    view.hidden = false;
    event.currentTarget.hidden = true;
  });
};

initialize();
