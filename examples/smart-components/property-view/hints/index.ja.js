// sf-view-properties はデータを持っていません。このページがそのホストです。record.load に以下のレコードを渡し、そのまま値を読み取ります。
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "settings",
  "collection": "shop.orders",
  "revision": 1,
  "label": "ショップの設定",
  "actions": [
    "record.edit"
  ],
  "sections": [
    {
      "key": "main",
      "label": "一般",
      "groups": [
        {
          "key": "main",
          "label": "注文手続き",
          "columns": 2,
          "fields": [
            {
              "key": "min_total",
              "label": "最低注文金額, 円",
              "propertyType": "number",
              "width": "half",
              "value": 500,
              "hint": "買い手が小額の金銭を支払うことはできない。."
            },
            {
              "key": "reserve",
              "label": "商品の予約、時計",
              "propertyType": "number",
              "width": "half",
              "value": 24,
              "hint": "売り上げが再開する前に、どれくらいの金額を支払うか。."
            }
          ]
        }
      ]
    }
  ]
};

const initialize = async () => {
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
