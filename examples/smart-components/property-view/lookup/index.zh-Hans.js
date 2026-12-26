// 宿主应用通过 field.options 提供可搜索、可分页的地区列表。
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "store-3",
  "collection": "shop.orders",
  "revision": 1,
  "label": "东部仓库",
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
          "label": "仓库",
          "columns": 2,
          "fields": [
            {
              "key": "kind",
              "label": "仓库类型",
              "propertyType": "lookup",
              "width": "half",
              "value": {
                "value": "own",
                "label": "自营"
              },
              "options": [
                {
                  "value": "own",
                  "label": "自营"
                },
                {
                  "value": "partner",
                  "label": "合作伙伴"
                },
                {
                  "value": "pickup",
                  "label": "自提点"
                }
              ]
            },
            {
              "key": "region",
              "label": "省份",
              "propertyType": "lookup",
              "width": "half",
              "value": {
                "value": "r3",
                "label": "鞑靼斯坦共和国"
              },
              "source": "regions"
            },
            {
              "key": "tags",
              "label": "存储类别",
              "propertyType": "lookup",
              "width": "full",
              "value": [
                {
                  "value": "kitchen",
                  "label": "厨具"
                },
                {
                  "value": "garden",
                  "label": "园艺"
                }
              ],
              "multiple": true,
              "options": [
                {
                  "value": "kitchen",
                  "label": "厨具"
                },
                {
                  "value": "garden",
                  "label": "园艺"
                },
                {
                  "value": "textile",
                  "label": "纺织品"
                },
                {
                  "value": "tools",
                  "label": "工具"
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
const regions = ["莫斯科", "圣彼得堡", "鞑靼斯坦共和国", "斯维尔德洛夫斯克州", "新西伯利亚州", "克拉斯诺达尔边疆区", "下诺夫哥罗德州", "萨马拉州", "罗斯托夫州", "巴什科尔托斯坦共和国", "彼尔姆边疆区", "沃罗涅日州"].map((label, index) => ({value: `r${index + 1}`, label}));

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
