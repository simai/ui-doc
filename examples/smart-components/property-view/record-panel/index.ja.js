// sf-view-properties はデータを持っていません。このページがそのホストです。record.load に下記のレコードを渡し、パネルの閉じる処理はページに任せます。
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "order-1042",
  "collection": "shop.orders",
  "revision": 1,
  "label": "注文 № 1042",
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
          "label": "注文",
          "columns": 2,
          "fields": [
            {
              "key": "number",
              "label": "番号",
              "propertyType": "string",
              "width": "half",
              "value": "1042",
              "readonly": true
            },
            {
              "key": "status",
              "label": "ステータス",
              "propertyType": "choice",
              "width": "half",
              "value": "paid",
              "options": [
                {
                  "value": "new",
                  "label": "新しい"
                },
                {
                  "value": "paid",
                  "label": "支払済み"
                },
                {
                  "value": "sent",
                  "label": "送信されました"
                }
              ]
            },
            {
              "key": "customer",
              "label": "買い手",
              "propertyType": "string",
              "width": "half",
              "value": "田中 杏"
            },
            {
              "key": "phone",
              "label": "電話",
              "propertyType": "string",
              "width": "half",
              "value": "+7 900 123-45-67"
            },
            {
              "key": "comment",
              "label": "コメント",
              "propertyType": "text",
              "width": "full",
              "value": "配達前1時間で電話"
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
          "label": "アドレス",
          "columns": 2,
          "fields": [
            {
              "key": "city",
              "label": "都市",
              "propertyType": "string",
              "width": "half",
              "value": "京都"
            },
            {
              "key": "street",
              "label": "ストリート",
              "propertyType": "string",
              "width": "half",
              "value": "バウマン, 1"
            },
            {
              "key": "date",
              "label": "配送日",
              "propertyType": "string",
              "width": "half",
              "value": "24 11月"
            },
            {
              "key": "courier",
              "label": "配達員",
              "propertyType": "string",
              "width": "half",
              "value": "佐藤 健"
            }
          ]
        }
      ]
    },
    {
      "key": "payment",
      "label": "支払い",
      "groups": [
        {
          "key": "payment",
          "label": "支払い",
          "columns": 2,
          "fields": [
            {
              "key": "method",
              "label": "方法",
              "propertyType": "string",
              "width": "half",
              "value": "オンラインでカードで"
            },
            {
              "key": "total",
              "label": "合計",
              "propertyType": "string",
              "width": "half",
              "value": "12 400 円"
            },
            {
              "key": "paid",
              "label": "支払済み",
              "propertyType": "string",
              "width": "half",
              "value": "21 11月"
            }
          ]
        }
      ]
    }
  ]
};

const initialize = async () => {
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
  // 星は問いかけます。ページは、お気に入りの項目を設定することで、好きな項目を記憶し、回答します。
  view.addEventListener('sf-property-view-favourite', (event) => {
    view.favourite = Boolean(event.detail.favourite);
  });
  view.addEventListener('sf-property-view-close', (event) => {
    if (event.detail.unsaved_fields > 0 && !window.confirm('入力は保存されません。.')) return;
    view.hidden = true;
    document.querySelector('#property-view-record-panel-reopen').hidden = false;
  });
  document.querySelector('#property-view-record-panel-reopen').addEventListener('click', (event) => {
    view.hidden = false;
    event.currentTarget.hidden = true;
  });
};

initialize();
