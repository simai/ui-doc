// sf-view-properties はデータを持っていません。このページがそのホストです。record.load に、以下のレコードと、field.options 向けの長い参照リストを提供します。
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "store-3",
  "collection": "shop.orders",
  "revision": 1,
  "label": "倉庫「東」",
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
          "label": "在庫",
          "columns": 2,
          "fields": [
            {
              "key": "kind",
              "label": "倉庫の種類",
              "propertyType": "lookup",
              "width": "half",
              "value": {
                "value": "own",
                "label": "自分の"
              },
              "options": [
                {
                  "value": "own",
                  "label": "自分の"
                },
                {
                  "value": "partner",
                  "label": "パートナー"
                },
                {
                  "value": "pickup",
                  "label": "発行点"
                }
              ]
            },
            {
              "key": "region",
              "label": "地域",
              "propertyType": "lookup",
              "width": "half",
              "value": {
                "value": "r3",
                "label": "タタルスタン"
              },
              "source": "regions"
            },
            {
              "key": "tags",
              "label": "何を保管する",
              "propertyType": "lookup",
              "width": "full",
              "value": [
                {
                  "value": "kitchen",
                  "label": "キッチン"
                },
                {
                  "value": "garden",
                  "label": "庭園"
                }
              ],
              "multiple": true,
              "options": [
                {
                  "value": "kitchen",
                  "label": "キッチン"
                },
                {
                  "value": "garden",
                  "label": "庭園"
                },
                {
                  "value": "textile",
                  "label": "テキスタイル"
                },
                {
                  "value": "tools",
                  "label": "ツール"
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
const regions = ["東京", "大阪", "タタルスタン", "スヴェルドロフ地区", "ノヴォシビリア地区", "クラウンダースカート", "低市区", "サマリ地区", "ロストフ地区", "バシュタイン", "ペルマの端", "ヴォルネージャ地区"].map((label, index) => ({value: `r${index + 1}`, label}));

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
