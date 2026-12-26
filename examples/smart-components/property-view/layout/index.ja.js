// 表示の調整について、このページに住んでいるホストが対応します。このカードは、保存された記録における2つのレイヤーを解決します：ホストが理由を説明する、書き込みできない共有レイヤーと、「表示を調整」が記述する、個人レイヤー。すべての変更は「表示を保存」とレイヤーの修正とともに、一度に保存されます。「リセット」は、「表示をリセット」とカードを使用して、個人レイヤーを削除します。
const base = {
  record_id: 'record-demo-contract',
  collection: 'docs.demo_contracts',
  revision: 7,
  label: '仕入れ契約 № 41/2026',
  sections: [
    {
      key: 'main',
      label: '契約',
      icon: 'description',
      groups: [
        {
          key: 'terms',
          label: '条件',
          columns: 2,
          fields: [
            { key: 'number', label: '番号', propertyType: 'string', value: '41/2026', width: 'half' },
            { key: 'signed', label: '署名', propertyType: 'date', value: '2026-10-02', width: 'half' },
            { key: 'amount', label: '合計, 円', propertyType: 'string', value: '1 280 000', width: 'half' },
            { key: 'payment', label: '支払い', propertyType: 'string', value: '50 % 後、残りは前へ。 10 日々', width: 'half' },
            { key: 'subject', label: '対象', propertyType: 'text', value: 'コーヒーメーカーCM-200, 250 パーティー、パーティー 50.', width: 'full' },
          ],
        },
        {
          key: 'parties',
          label: '各当事者',
          columns: 2,
          fields: [
            { key: 'buyer', label: '買い手', propertyType: 'string', value: '株式会社朝日」', width: 'half' },
            { key: 'seller', label: 'サプライヤー', propertyType: 'string', value: '北倉庫株式会社」', width: 'half' },
            { key: 'manager', label: 'マネージャー', propertyType: 'string', value: '高橋 由美', width: 'half' },
            { key: 'lawyer', label: '弁護士', propertyType: 'string', value: 'パウロ・エルシュフ', width: 'half' },
          ],
        },
      ],
    },
    {
      key: 'delivery',
      label: '供給',
      icon: 'local_shipping',
      groups: [
        {
          key: 'shipping',
          label: '配送',
          columns: 2,
          fields: [
            { key: 'address', label: '倉庫アドレス', propertyType: 'string', value: '東京都江東区新木場, 3', width: 'full' },
            { key: 'first', label: 'ファーストパーティー', propertyType: 'date', value: '2026-11-20', width: 'half' },
            { key: 'last', label: '最後の党', propertyType: 'date', value: '2027-02-20', width: 'half' },
          ],
        },
      ],
    },
  ],
};

const copy = (value) => JSON.parse(JSON.stringify(value));
const empty = () => ({ schema_version: 1, sections: {}, groups: {}, fields: {} });

// 記録を層ごとに提示します。まず、場所、順序、名前、幅、そして隠されたものを提示します。このコンポーネントは、ホストが答える内容を描画するために、各層を送信し、ホストが層を保持することで、読み込みごとにそれらを解決します。各グループから抽出された層は、「非表示」にあります。
const resolve = (base, stack) => {
  const record = copy(base);
  const layer = { sections: {}, groups: {}, fields: {} };
  for (const one of stack) {
    for (const bucket of ['sections', 'groups', 'fields']) {
      for (const [key, entry] of Object.entries(one?.[bucket] ?? {})) layer[bucket][key] = { ...(layer[bucket][key] ?? {}), ...entry };
    }
  }
  const order = (bucket) => (a, b) => (layer[bucket][a.key]?.order ?? 1e6) - (layer[bucket][b.key]?.order ?? 1e6);
  const look = (entry, names) => Object.fromEntries(names.filter((name) => name in entry).map((name) => [name, entry[name]]));
  for (const [key, entry] of Object.entries(layer.sections)) {
    if (!record.sections.some((section) => section.key === key) && entry.label) record.sections.push({ key, label: entry.label, groups: [] });
  }
  const groups = record.sections.flatMap((section) => section.groups.map((group) => ({ group, section: section.key })));
  for (const [key, entry] of Object.entries(layer.groups)) {
    if (!groups.some((one) => one.group.key === key) && entry.label) groups.push({ group: { key, label: entry.label, columns: entry.columns ?? 1, fields: [] }, section: entry.section });
  }
  const fields = groups.flatMap(({ group }) => group.fields.map((field) => ({ field, group: group.key })));
  for (const section of record.sections) {
    Object.assign(section, look(layer.sections[section.key] ?? {}, ['label', 'icon', 'hidden']));
    section.groups = [];
  }
  for (const one of groups) {
    one.group.fields = [];
    Object.assign(one.group, look(layer.groups[one.group.key] ?? {}, ['label', 'hidden', 'columns']));
    const home = layer.groups[one.group.key]?.section ?? one.section;
    (record.sections.find((section) => section.key === home) ?? record.sections[0]).groups.push(one.group);
  }
  record.unplaced = [];
  for (const one of fields) {
    const entry = layer.fields[one.field.key] ?? {};
    Object.assign(one.field, look(entry, ['width', 'label', 'hint', 'variant', 'hidden']));
    const home = 'group' in entry ? entry.group : one.group;
    if (home === null) record.unplaced.push(one.field);
    else groups.find(({ group }) => group.key === home)?.group.fields.push(one.field);
  }
  record.sections.sort(order('sections'));
  for (const section of record.sections) {
    section.groups.sort(order('groups'));
    for (const group of section.groups) group.fields.sort(order('fields'));
  }
  record.unplaced.sort(order('fields'));
  return record;
};

// 共有レイヤーは、部署のものです。すべての人の弁護士を隠します。
const layers = {
  shared: { revision: 3, view: { ...empty(), fields: { lawyer: { hidden: true } } } },
  personal: { revision: 1, view: empty() },
};

const answer = () => {
  const record = resolve(base, [layers.shared.view, layers.personal.view]);
  record.view = {
    layers: copy(layers),
    editable: ['personal'],
    denied: { shared: '一般的な表示が変更するセクション管理者.' },
  };
  return { answer: 'applied', record };
};

const initializeContractLayout = async () => {
  await customElements.whenDefined('sf-view-properties');
  const panel = document.querySelector('#contract-layout-property-view');
  if (!panel || panel.dataset.exampleReady === 'true') return;
  panel.dataset.exampleReady = 'true';

  panel.setHostPort({
    version: '1.7.0',
    capabilities: ['view-settings'],
    async raise(intent, payload) {
      if (intent.startsWith('view.')) docara.example.log(intent, payload);
      if (intent === 'record.load') return answer();
      if (intent === 'view.save') {
        const kind = payload?.target?.kind;
        const stored = layers[kind];
        if (kind !== 'personal') return { answer: 'refused', message: '一般的な表示が変更するセクション管理者.' };
        // 元の修正に対する書き込みは、対立を意味します。誰かがレイヤーを変更したため、コンポーネントがカードを再度読み取り、それを伝えています。
        if (payload.target.revision !== stored.revision) return { answer: 'conflict', revision: stored.revision, view: copy(stored.view) };
        stored.view = copy(payload.view);
        stored.revision += 1;
        return { answer: 'applied', revision: stored.revision };
      }
      if (intent === 'view.reset') {
        layers.personal = { revision: layers.personal.revision + 1, view: empty() };
        return { answer: 'applied', revision: layers.personal.revision };
      }
      return { answer: 'unavailable', reason: 'unknown-intent' };
    },
  });
};

initializeContractLayout();
