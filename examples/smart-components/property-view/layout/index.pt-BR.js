// Organizar uma vista, respondida por um aplicação que vive nesta página.
//
// O cartão resolve duas camadas sobre o registro armazenado: o compartilhado, que
// esta pessoa não pode escrever (a aplicação diz o porquê), e o pessoal, que
// Personalizar visualização escreve. Cada mudança é salva de uma vez com view.save e
// a revisão da camada; Redefinir remove a camada pessoal com view.reset
// e o cartão mostra o que está debaixo dele.
const base = {
  record_id: 'record-demo-contract',
  collection: 'docs.demo_contracts',
  revision: 7,
  label: 'Contrato de fornecimento № 41/2026',
  sections: [
    {
      key: 'main',
      label: 'Contrato',
      icon: 'description',
      groups: [
        {
          key: 'terms',
          label: 'Condições',
          columns: 2,
          fields: [
            { key: 'number', label: 'Número', propertyType: 'string', value: '41/2026', width: 'half' },
            { key: 'signed', label: 'Assinado', propertyType: 'date', value: '2026-10-02', width: 'half' },
            { key: 'amount', label: 'Valor, R$', propertyType: 'string', value: '1 280 000', width: 'half' },
            { key: 'payment', label: 'Pagamento', propertyType: 'string', value: '50 % adiantado, saldo em 10 dias', width: 'half' },
            { key: 'subject', label: 'Objeto', propertyType: 'text', value: 'Fornecimento de moedores de café MC-200, 250 unidades, em lotes de 50.', width: 'full' },
          ],
        },
        {
          key: 'parties',
          label: 'Partes',
          columns: 2,
          fields: [
            { key: 'buyer', label: 'Cliente', propertyType: 'string', value: 'Café da Manhã Ltda.', width: 'half' },
            { key: 'seller', label: 'Fornecedor', propertyType: 'string', value: 'Armazém do Norte Ltda.', width: 'half' },
            { key: 'manager', label: 'Gerente', propertyType: 'string', value: 'Irene Costa', width: 'half' },
            { key: 'lawyer', label: 'Advogado', propertyType: 'string', value: 'Paulo Esteves', width: 'half' },
          ],
        },
      ],
    },
    {
      key: 'delivery',
      label: 'Distribuição',
      icon: 'local_shipping',
      groups: [
        {
          key: 'shipping',
          label: 'Entrega',
          columns: 2,
          fields: [
            { key: 'address', label: 'Endereço do depósito', propertyType: 'string', value: 'São Paulo, Rua do Depósito, 3', width: 'full' },
            { key: 'first', label: 'Primeiro lote', propertyType: 'date', value: '2026-11-20', width: 'half' },
            { key: 'last', label: 'Último lote', propertyType: 'date', value: '2027-02-20', width: 'half' },
          ],
        },
      ],
    },
  ],
};

const copy = (value) => JSON.parse(JSON.stringify(value));
const empty = () => ({ schema_version: 1, sections: {}, groups: {}, fields: {} });

// Coloca o registro armazenado através de camadas, o inferior primeiro: lugares,
// ordem, nomes, larguras e o que está oculto. O componente envia uma camada e
// o que a aplicação responde, de modo que um host que mantém camadas resolve-los em
// Um campo que uma camada leva de cada grupo (grupo: null) encontra-se em
// Sem alocação.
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

// A camada compartilhada é do departamento: esconde o advogado para todos.
const layers = {
  shared: { revision: 3, view: { ...empty(), fields: { lawyer: { hidden: true } } } },
  personal: { revision: 1, view: empty() },
};

const answer = () => {
  const record = resolve(base, [layers.shared.view, layers.personal.view]);
  record.view = {
    layers: copy(layers),
    editable: ['personal'],
    denied: { shared: 'O administrador da seção altera a visualização compartilhada.' },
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
        if (kind !== 'personal') return { answer: 'refused', message: 'O administrador da seção altera a visualização compartilhada.' };
        // Uma escrita contra uma revisão antiga é um conflito: alguém mudou
        // A camada. O componente lê o cartão novamente e diz isso.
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
