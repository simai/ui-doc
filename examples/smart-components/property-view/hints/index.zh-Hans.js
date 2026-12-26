// 字段的说明文字随记录一同返回。
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "settings",
  "collection": "shop.orders",
  "revision": 1,
  "label": "商店设置",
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
          "label": "结账",
          "columns": 2,
          "fields": [
            {
              "key": "min_total",
              "label": "最低订单金额（卢布）",
              "propertyType": "number",
              "width": "half",
              "value": 500,
              "hint": "购物车金额低于此限额时，买家无法下单。"
            },
            {
              "key": "reserve",
              "label": "库存预留时间（小时）",
              "propertyType": "number",
              "width": "half",
              "value": 24,
              "hint": "商品等待付款的时间。超时后，商品将重新上架销售。"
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
