// 宿主应用提供记录并保存字段和视图设置。
const record = {
  answer: 'applied',
  record: {
    record_id: 'record-demo-solution',
    collection: 'docs.demo_solutions',
    revision: 4,
    label: 'SIMAI：支付 #178',
    sections: [
      {
        key: 'main',
        label: '常规',
        rare: false,
        hidden: false,
        groups: [
          {
            key: 'main',
            label: '基本信息',
            columns: 2,
            fields: [
              { key: 'code', label: '解决方案编号', propertyType: 'string', value: 'simai.payments', width: 'half', required: true },
              { key: 'title', label: '名称', propertyType: 'string', value: 'SIMAI：支付 #178', width: 'half', required: true },
              { key: 'section', label: '分区', propertyType: 'record', width: 'half',
                value: { value: 'record-demo-section', label: '支付与结算', href: 'https://ui.simai.io/zh-hans/sets/view/table/' } },
              { key: 'version', label: '版本', propertyType: 'string', value: '2.4.1', width: 'half' },
              { key: 'summary', label: '描述', propertyType: 'text', width: 'full',
                value: '收款、退款和银行对账。' },
            ],
          },
          {
            key: 'state',
            label: '状态',
            columns: 2,
            fields: [
              { key: 'status', label: '状态', propertyType: 'choice', width: 'half', value: 'active',
                options: [
                  { value: 'active', label: '开发中' },
                  { value: 'frozen', label: '已冻结' },
                  { value: 'archived', label: '已归档' },
                ] },
              { key: 'released', label: '已发布', propertyType: 'date', value: '2026-09-18', width: 'half' },
              { key: 'public', label: '所有人可见', propertyType: 'boolean', value: true, width: 'half' },
              { key: 'owner', label: '负责人', propertyType: 'string', value: '集成部', width: 'half' },
            ],
          },
        ],
      },
    ],
  },
};

const profiles = [
  { id: 'default', label: '标准视图', shared: true },
  { id: 'expert', label: '专家视图', shared: true },
  { id: 'mine', label: '个人', shared: false },
];
let current = 'default';

const copy = (value) => JSON.parse(JSON.stringify(value));

const answer = () => {
  const next = copy(record);
  next.record.view = { ...(next.record.view ?? {}), profiles: copy(profiles), profile: current, editable: ['personal'] };
  return next;
};

const initializeSolutionPropertyView = async () => {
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

  const panel = document.querySelector('#solution-property-view');
  if (!panel || panel.dataset.exampleReady === 'true') return;
  panel.dataset.exampleReady = 'true';

  panel.setHostPort({
    version: '1.7.0',
    capabilities: ['view-settings'],
    async raise(intent, payload) {
      if (intent === 'record.load') return answer();
      if (intent === 'group.save') {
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
