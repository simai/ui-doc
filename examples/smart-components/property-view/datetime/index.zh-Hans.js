// 宿主应用按 ISO 8601 格式读取并保存起止时间。
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "promo-5",
  "collection": "shop.orders",
  "revision": 1,
  "label": "黑色星期五",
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
          "label": "活动时间",
          "columns": 2,
          "fields": [
            {
              "key": "starts",
              "label": "开始时间",
              "propertyType": "datetime",
              "width": "half",
              "value": "2026-11-27T09:00:00+03:00"
            },
            {
              "key": "ends",
              "label": "结束时间",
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
