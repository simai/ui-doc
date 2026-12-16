// 名前付きのビュー、このページに存在するホストによって応答されます。各ビューは、恒久的なIDを持つ完全な構成です。ホストはビューのリストと、各ビューを構成するレイヤーを保持し、選択されたビューを通してカードを提示することで、すべての読み取りに応答します。「普通」はコストとサプライヤーを省略し、「販売用」は価格と在庫を優先的に表示し、「専門的」はすべてのフィールドを表示します。「ビューを設定」はリストを保持します。新しいビューは、画面上に表示されている内容から開始され、名前の変更はIDを保持し、最後に共有されたビューは削除できません。
const base = {
  record_id: 'record-demo-grinder',
  collection: 'docs.demo_products',
  revision: 3,
  label: 'コーヒー「朝」-200',
  sections: [
    {
      key: 'main',
      label: '商品',
      groups: [
        {
          key: 'about',
          label: '概要',
          columns: 2,
          fields: [
            { key: 'sku', label: '商品番号', propertyType: 'string', value: 'KM-200-W', width: 'half' },
            { key: 'title', label: '名前', propertyType: 'string', value: 'コーヒー「朝」-200', width: 'half' },
            { key: 'category', label: 'カテゴリー', propertyType: 'choice', value: 'kitchen', width: 'half',
              options: [
                { value: 'kitchen', label: 'キッチン技術' },
                { value: 'coffee', label: 'コーヒーのすべて' },
              ] },
            { key: 'supplier', label: 'サプライヤー', propertyType: 'string', value: '北倉庫株式会社」', width: 'half' },
          ],
        },
        {
          key: 'money',
          label: '価格と残り',
          columns: 2,
          fields: [
            { key: 'price', label: '価格, 円', propertyType: 'string', value: '4 990', width: 'half' },
            { key: 'cost', label: '自己費用, 円', propertyType: 'string', value: '3 120', width: 'half' },
            { key: 'stock', label: '残り、何.', propertyType: 'string', value: '38', width: 'half' },
            { key: 'reserved', label: '保有、シュト.', propertyType: 'string', value: '6', width: 'half' },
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

// 表示ごとに1層、コンポーネントが記述する形状で。
const views = {
  default: { revision: 1, view: { ...empty(), fields: { supplier: { hidden: true }, cost: { hidden: true }, reserved: { hidden: true } } } },
  sales: { revision: 1, view: { ...empty(), groups: { money: { order: 1, label: '販売' }, about: { order: 2 } }, fields: { cost: { hidden: true }, supplier: { hidden: true } } } },
  expert: { revision: 1, view: empty() },
};
const profiles = [
  { id: 'default', label: '通常', shared: true },
  { id: 'sales', label: '売り上げのために', shared: true },
  { id: 'expert', label: '専門家', shared: true },
];
let current = 'default';
let made = 0;

// 視覚の階層とは、その視覚そのものによるものです。共有の視覚は「共有の階層」と、個人的な視覚は「個人的な階層」として記述されます。
const kindOf = (id) => (profiles.find((profile) => profile.id === id)?.shared ? 'shared' : 'personal');

const answer = () => {
  const record = resolve(base, [views[current].view]);
  const kind = kindOf(current);
  record.view = {
    profiles: copy(profiles),
    profile: current,
    layers: { [kind]: copy(views[current]) },
    editable: [kind],
  };
  return { answer: 'applied', record };
};

const initializeProductViews = async () => {
  await customElements.whenDefined('sf-view-properties');
  const panel = document.querySelector('#product-views-property-view');
  if (!panel || panel.dataset.exampleReady === 'true') return;
  panel.dataset.exampleReady = 'true';

  panel.setHostPort({
    version: '1.7.0',
    capabilities: ['view-settings'],
    async raise(intent, payload) {
      if (intent.startsWith('view.')) docara.example.log(intent, payload);
      if (intent === 'record.load') return answer();
      if (intent === 'view.profile') {
        if (!views[payload?.profile]) return { answer: 'refused', reason: 'unknown-view' };
        current = payload.profile;
        return answer();
      }
      if (intent === 'view.save') {
        const stored = views[current];
        if (payload?.target?.revision !== stored.revision) return { answer: 'conflict', revision: stored.revision, view: copy(stored.view) };
        stored.view = copy(payload.view);
        stored.revision += 1;
        return { answer: 'applied', revision: stored.revision };
      }
      if (intent === 'view.reset') {
        views[current] = { revision: views[current].revision + 1, view: empty() };
        return { answer: 'applied', revision: views[current].revision };
      }
      if (intent === 'view.create') {
        // IDはホストのものです。それが、リネームによってIDが保持されることを可能にします。
        made += 1;
        const id = `mine-${made}`;
        profiles.push({ id, label: String(payload?.label ?? ''), shared: Boolean(payload?.shared) });
        views[id] = { revision: 1, view: copy(payload?.view ?? views[current].view) };
        current = id;
        return answer();
      }
      if (intent === 'view.rename') {
        const found = profiles.find((profile) => profile.id === payload?.profile);
        if (!found) return { answer: 'refused', reason: 'unknown-view' };
        found.label = String(payload.label ?? found.label);
        return answer();
      }
      if (intent === 'view.delete') {
        const found = profiles.find((profile) => profile.id === payload?.profile);
        if (!found) return { answer: 'refused', reason: 'unknown-view' };
        if (found.shared && profiles.filter((profile) => profile.shared).length < 2) return { answer: 'refused', reason: 'last-shared-view' };
        profiles.splice(profiles.indexOf(found), 1);
        delete views[found.id];
        if (current === found.id) current = profiles[0].id;
        return answer();
      }
      return { answer: 'unavailable', reason: 'unknown-intent' };
    },
  });
};

initializeProductViews();
