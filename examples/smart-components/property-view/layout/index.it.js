// Alla scheda l’applicazione sovrappone la configurazione condivisa, bloccata per questo utente, e poi quella personale modificata in «Configura la vista». Ogni modifica chiama view.save con la revisione della configurazione. «Ripristina» rimuove la configurazione personale tramite view.reset per tornare alla vista sottostante.
const base = {
  record_id: 'record-demo-contract',
  collection: 'docs.demo_contracts',
  revision: 7,
  label: 'Contratto di fornitura № 41/2026',
  sections: [
    {
      key: 'main',
      label: 'Contratto',
      icon: 'description',
      groups: [
        {
          key: 'terms',
          label: 'Condizioni',
          columns: 2,
          fields: [
            { key: 'number', label: 'Numero', propertyType: 'string', value: '41/2026', width: 'half' },
            { key: 'signed', label: 'Firmato', propertyType: 'date', value: '2026-10-02', width: 'half' },
            { key: 'amount', label: 'Importo, €', propertyType: 'string', value: '1 280 000', width: 'half' },
            { key: 'payment', label: 'Pagamento', propertyType: 'string', value: '50 % all’ordine, saldo entro 10 giorni', width: 'half' },
            { key: 'subject', label: 'Oggetto', propertyType: 'text', value: 'Fornitura di macinacaffè KM-200, 250 pezzi, in lotti da 50.', width: 'full' },
          ],
        },
        {
          key: 'parties',
          label: 'Parti',
          columns: 2,
          fields: [
            { key: 'buyer', label: 'Cliente', propertyType: 'string', value: 'Società «Aurora»', width: 'half' },
            { key: 'seller', label: 'Fornitore', propertyType: 'string', value: 'Società «Magazzini del Nord»', width: 'half' },
            { key: 'manager', label: 'Responsabile', propertyType: 'string', value: 'Irene Martini', width: 'half' },
            { key: 'lawyer', label: 'Consulente legale', propertyType: 'string', value: 'Paolo Bernardi', width: 'half' },
          ],
        },
      ],
    },
    {
      key: 'delivery',
      label: 'Distribuzione',
      icon: 'local_shipping',
      groups: [
        {
          key: 'shipping',
          label: 'Consegna',
          columns: 2,
          fields: [
            { key: 'address', label: 'Indirizzo del magazzino', propertyType: 'string', value: 'Milano, via dei Magazzini, 3', width: 'full' },
            { key: 'first', label: 'Primo lotto', propertyType: 'date', value: '2026-11-20', width: 'half' },
            { key: 'last', label: 'Ultimo lotto', propertyType: 'date', value: '2027-02-20', width: 'half' },
          ],
        },
      ],
    },
  ],
};

const copy = (value) => JSON.parse(JSON.stringify(value));
const empty = () => ({ schema_version: 1, sections: {}, groups: {}, fields: {} });

// L’applicazione applica le configurazioni in ordine per posizionare, ordinare, denominare, dimensionare e nascondere i campi. Il componente invia una configurazione e visualizza la risposta. L’applicazione ricalcola il risultato a ogni lettura. Un campo rimosso da tutti i gruppi (group: null) compare in «Campi non posizionati».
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

// La configurazione condivisa appartiene al servizio. Nasconde a tutti il campo Consulente legale.
const layers = {
  shared: { revision: 3, view: { ...empty(), fields: { lawyer: { hidden: true } } } },
  personal: { revision: 1, view: empty() },
};

const answer = () => {
  const record = resolve(base, [layers.shared.view, layers.personal.view]);
  record.view = {
    layers: copy(layers),
    editable: ['personal'],
    denied: { shared: 'La vista condivisa è gestita dall’amministratore della sezione.' },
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
        if (kind !== 'personal') return { answer: 'refused', message: 'La vista condivisa è gestita dall’amministratore della sezione.' };
        // Una scrittura basata su una revisione precedente entra in conflitto con una modifica concorrente. Il componente ricarica la scheda e avvisa l’utente.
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
