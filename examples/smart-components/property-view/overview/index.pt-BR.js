// Um registro, respondido por um aplicação que vive nesta página.
//
// sf-property-view não possui dados: levanta uma intenção e desenha qualquer que seja a
// O exemplo é esse aplicação, então o painel aqui se comporta exatamente como
// contra um real – incluindo uma poupança que retorna como uma nova
// revision.
const record = {
  answer: 'applied',
  record: {
    record_id: 'record-demo-solution',
    collection: 'docs.demo_solutions',
    revision: 4,
    label: 'SIMAI: Pagamentos №178',
    sections: [
      {
        key: 'main',
        label: 'Geral.',
        rare: false,
        hidden: false,
        groups: [
          {
            key: 'main',
            label: 'Principal',
            columns: 2,
            fields: [
              { key: 'code', label: 'Código da solução', propertyType: 'string', value: 'simai.payments', width: 'half', required: true },
              { key: 'title', label: 'Nome', propertyType: 'string', value: 'SIMAI: Pagamentos №178', width: 'half', required: true },
              { key: 'section', label: 'Seção', propertyType: 'record', width: 'half',
                value: { value: 'record-demo-section', label: 'Pagamentos e faturamento', href: 'https://ui.simai.io/ru/sets/view/table/' } },
              { key: 'version', label: 'Versão', propertyType: 'string', value: '2.4.1', width: 'half' },
              { key: 'summary', label: 'Descrição', propertyType: 'text', width: 'full',
                value: 'Recebimento de pagamentos, estornos e conciliação bancária.' },
            ],
          },
          {
            key: 'state',
            label: 'Estado',
            columns: 2,
            fields: [
              { key: 'status', label: 'Status', propertyType: 'choice', width: 'half', value: 'active',
                options: [
                  { value: 'active', label: 'Em desenvolvimento' },
                  { value: 'frozen', label: 'Congelado' },
                  { value: 'archived', label: 'Arquivado' },
                ] },
              { key: 'released', label: 'Publicado', propertyType: 'date', value: '2026-09-18', width: 'half' },
              { key: 'public', label: 'Disponível para todos', propertyType: 'boolean', value: true, width: 'half' },
              { key: 'owner', label: 'Responsável', propertyType: 'string', value: 'Equipe de integrações', width: 'half' },
            ],
          },
        ],
      },
    ],
  },
};

// Os pontos de vista nomeados este exemplo mantém. Os IDs são permanentes, que é o que faz um
// renomear como uma alteração de nome; `shared` informa a quem pertence a visualização.
const profiles = [
  { id: 'default', label: 'Regular', shared: true },
  { id: 'expert', label: 'Especial', shared: true },
  { id: 'mine', label: 'Pessoal', shared: false },
];
let current = 'default';

const copy = (value) => JSON.parse(JSON.stringify(value));

// Todas as respostas lidas com a lista que este exemplo está mantendo e a visão
// Resolvido, porque a lista é da aplicação.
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

  // O que este aplicação pode fazer é declarado, não assumido: o painel oferece apenas o
  // controla cuja capacidade a aplicação reivindica.
  panel.setHostPort({
    version: '1.7.0',
    capabilities: ['view-settings'],
    async raise(intent, payload) {
      if (intent === 'record.load') return answer();
      if (intent === 'group.save') {
        // Um host real valida e retorna o registro que ele armazenou. Este
        // os valores dados e as respostas com a próxima revisão, que
        // É o que faz o painel deixar de editar.
        // A intenção nomeia a seção e o grupo do qual foi criado, e
        // carrega apenas os campos que mudaram - não todo o registro.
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
        // A última visão compartilhada permanece: um escopo com nenhum não tem nada para um
        // pessoa que não fez nenhum de seus próprios.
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
