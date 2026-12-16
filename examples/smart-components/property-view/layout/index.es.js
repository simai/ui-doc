// El host aplica dos capas al registro: la compartida, que este usuario no puede modificar, y la personal, que se edita en «Configurar la vista». Cada cambio se guarda con view.save y la revisión de la capa. «Restablecer» elimina la capa personal con view.reset y deja visible la compartida.
const base = {
  record_id: 'record-demo-contract',
  collection: 'docs.demo_contracts',
  revision: 7,
  label: 'Contrato de suministro n.º 41/2026',
  sections: [
    {
      key: 'main',
      label: 'Contrato',
      icon: 'description',
      groups: [
        {
          key: 'terms',
          label: 'Condiciones',
          columns: 2,
          fields: [
            { key: 'number', label: 'Número', propertyType: 'string', value: '41/2026', width: 'half' },
            { key: 'signed', label: 'Firmado', propertyType: 'date', value: '2026-10-02', width: 'half' },
            { key: 'amount', label: 'Importe, ₽', propertyType: 'string', value: '1 280 000', width: 'half' },
            { key: 'payment', label: 'Pago', propertyType: 'string', value: '50 % por adelantado, el resto en 10 días', width: 'half' },
            { key: 'subject', label: 'Objeto', propertyType: 'text', value: 'Suministro de molinillos de café KM-200, 250 unidades, en lotes de 50.', width: 'full' },
          ],
        },
        {
          key: 'parties',
          label: 'Partes',
          columns: 2,
          fields: [
            { key: 'buyer', label: 'Comprador', propertyType: 'string', value: 'S. L. «Mañana»', width: 'half' },
            { key: 'seller', label: 'Proveedor', propertyType: 'string', value: 'S. L. «Almacén Norte»', width: 'half' },
            { key: 'manager', label: 'Gestora', propertyType: 'string', value: 'Irina Kotova', width: 'half' },
            { key: 'lawyer', label: 'Asesor jurídico', propertyType: 'string', value: 'Pável Yershov', width: 'half' },
          ],
        },
      ],
    },
    {
      key: 'delivery',
      label: 'Suministro',
      icon: 'local_shipping',
      groups: [
        {
          key: 'shipping',
          label: 'Entrega',
          columns: 2,
          fields: [
            { key: 'address', label: 'Dirección del almacén', propertyType: 'string', value: 'Moscú, c/. Skládochnaya, 3', width: 'full' },
            { key: 'first', label: 'Primer lote', propertyType: 'date', value: '2026-11-20', width: 'half' },
            { key: 'last', label: 'Último lote', propertyType: 'date', value: '2027-02-20', width: 'half' },
          ],
        },
      ],
    },
  ],
};

const copy = (value) => JSON.parse(JSON.stringify(value));
const empty = () => ({ schema_version: 1, sections: {}, groups: {}, fields: {} });

// Las capas se aplican desde la inferior y definen posición, orden, nombres, anchos y visibilidad. El host calcula el resultado en cada lectura. Un campo sin grupo (group: null) aparece en «Sin colocar».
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

// La capa compartida pertenece al departamento y oculta el campo de asesor jurídico para todos.
const layers = {
  shared: { revision: 3, view: { ...empty(), fields: { lawyer: { hidden: true } } } },
  personal: { revision: 1, view: empty() },
};

const answer = () => {
  const record = resolve(base, [layers.shared.view, layers.personal.view]);
  record.view = {
    layers: copy(layers),
    editable: ['personal'],
    denied: { shared: 'El administrador de la sección modifica la vista compartida.' },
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
        if (kind !== 'personal') return { answer: 'refused', message: 'El administrador de la sección modifica la vista compartida.' };
        // Guardar con una revisión anterior produce un conflicto: alguien ha modificado la capa. La ficha se vuelve a leer y el componente informa del cambio.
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
