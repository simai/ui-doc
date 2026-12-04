// 一つの記録で、このページに住むホストによって回答されます。sf-property-viewはデータを持っていません。代わりに、ホストの回答を提示し、それに基づいて回答を生成します。例えば、このホストを使用した場合、このパネルは実際のホストと同じように動作します – 変更を保存した場合も、新しいバージョンとして復元されます。
const record = {
  answer: 'applied',
  record: {
    record_id: 'record-demo-solution',
    collection: 'docs.demo_solutions',
    revision: 4,
    label: 'SIMAI: 決済 №178',
    sections: [
      {
        key: 'main',
        label: '一般',
        rare: false,
        hidden: false,
        groups: [
          {
            key: 'main',
            label: '主要',
            columns: 2,
            fields: [
              { key: 'code', label: '解決コード', propertyType: 'string', value: 'simai.payments', width: 'half', required: true },
              { key: 'title', label: '名前', propertyType: 'string', value: 'SIMAI: 決済 №178', width: 'half', required: true },
              { key: 'section', label: 'セクション', propertyType: 'record', width: 'half',
                value: { value: 'record-demo-section', label: '決済と請求', href: 'https://ui.simai.io/ja/sets/view/table/' } },
              { key: 'version', label: 'バージョン', propertyType: 'string', value: '2.4.1', width: 'half' },
              { key: 'summary', label: '概要', propertyType: 'text', width: 'full',
                value: '支払いを受け取る、返金、銀行との交付.' },
            ],
          },
          {
            key: 'state',
            label: '状態',
            columns: 2,
            fields: [
              { key: 'status', label: 'ステータス', propertyType: 'choice', width: 'half', value: 'active',
                options: [
                  { value: 'active', label: '発展' },
                  { value: 'frozen', label: '凍結' },
                  { value: 'archived', label: 'アーカイブで' },
                ] },
              { key: 'released', label: '発行', propertyType: 'date', value: '2026-09-18', width: 'half' },
              { key: 'public', label: 'すべての人にアクセス', propertyType: 'boolean', value: true, width: 'half' },
              { key: 'owner', label: '担当者', propertyType: 'string', value: '統合部門', width: 'half' },
            ],
          },
        ],
      },
    ],
  },
};

// この例では、指定されたビューを保持しています。IDは永続的に保持されるため、リネームは実際にリネームとなるのです。「shared」は、どのビューであるかを特定します。
const profiles = [
  { id: 'default', label: '通常', shared: true },
  { id: 'expert', label: '専門家', shared: true },
  { id: 'mine', label: '個人', shared: false },
];
let current = 'default';

const copy = (value) => JSON.parse(JSON.stringify(value));

// この読み込みごとに、この例で保持されているリストと、それが解決した視点に基づいて回答します。なぜなら、このリストはホストが所有しているから。
const answer = () => {
  const next = copy(record);
  next.record.view = { ...(next.record.view ?? {}), profiles: copy(profiles), profile: current, editable: ['personal'] };
  return next;
};

const initializeSolutionPropertyView = async () => {
  await customElements.whenDefined('sf-view-properties');

  const panel = document.querySelector('#solution-property-view');
  if (!panel || panel.dataset.exampleReady === 'true') return;
  panel.dataset.exampleReady = 'true';

  // このホストが提供できることは、推測ではなく、明示的に宣言されます。パネはあるホストが提示する機能のみを提供します。
  panel.setHostPort({
    version: '1.7.0',
    capabilities: ['view-settings'],
    async raise(intent, payload) {
      if (intent === 'record.load') return answer();
      if (intent === 'group.save') {
        // このホストは、保存したレコードを検証し、返します。この機能は、与えられた値をそのまま利用し、次の修正で回答することで、パネルによる編集を完了させるように設計されています。この機能は、セクション名と、それが作成されたグループを特定し、変更されたフィールドのみを保持します。
        const group = record.record.sections
          .find((section) => section.key === payload?.section)?.groups
          .find((item) => item.key === payload?.group);
        for (const field of group?.fields ?? []) {
          if (payload?.values && field.key in payload.values) field.value = payload.values[field.key];
        }
        record.record.revision += 1;
        return answer();
      }
      if (intent === 'view.profile') {
        if (!profiles.some((profile) => profile.id === payload?.profile)) {
          return { answer: 'refused', reason: 'unknown-view' };
        }
        current = payload.profile;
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
        // 最後の共有された視点は：何も持っていない範囲は、自分にも何も持っていない人に、何も与えない。
        if (found.shared && profiles.filter((profile) => profile.shared).length < 2) {
          return { answer: 'refused', reason: 'last-shared-view' };
        }
        profiles.splice(profiles.indexOf(found), 1);
        if (current === found.id) current = profiles[0]?.id ?? null;
        return answer();
      }
      return { answer: 'unavailable', reason: 'unknown-intent' };
    },
  });
};

initializeSolutionPropertyView();
