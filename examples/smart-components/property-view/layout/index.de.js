// Diese Seite übernimmt die Rolle der Anwendung beim Anordnen einer Ansicht.
//
// Die Datensatzkarte wendet zwei Ebenen auf den gespeicherten Datensatz an: eine gemeinsame,
// die hier schreibgeschützt ist (die Anwendung liefert die Begründung), und eine persönliche.
// »Ansicht anordnen« schreibt in die persönliche Ebene. Jede Änderung wird
// sofort mit view.save und der Revision der Ebene gespeichert. »Zurücksetzen«
// entfernt die persönliche Ebene mit view.reset. Die Karte zeigt dann die darunterliegende Ebene.
const base = {
  record_id: 'record-demo-contract',
  collection: 'docs.demo_contracts',
  revision: 7,
  label: 'Liefervertrag Nr. 41/2026',
  sections: [
    {
      key: 'main',
      label: 'Vertrag',
      icon: 'description',
      groups: [
        {
          key: 'terms',
          label: 'Bedingungen',
          columns: 2,
          fields: [
            { key: 'number', label: 'Nummer', propertyType: 'string', value: '41/2026', width: 'half' },
            { key: 'signed', label: 'Unterzeichnet am', propertyType: 'date', value: '2026-10-02', width: 'half' },
            { key: 'amount', label: 'Betrag, €', propertyType: 'string', value: '1 280 000', width: 'half' },
            { key: 'payment', label: 'Zahlung', propertyType: 'string', value: '50 % im Voraus, Restzahlung innerhalb von 10 Tagen', width: 'half' },
            { key: 'subject', label: 'Vertragsgegenstand', propertyType: 'text', value: 'Lieferung von 250 Kaffeemühlen KM-200 in Losen zu je 50 Geräten.', width: 'full' },
          ],
        },
        {
          key: 'parties',
          label: 'Vertragsparteien',
          columns: 2,
          fields: [
            { key: 'buyer', label: 'Kundin', propertyType: 'string', value: 'OOO »Morgen«', width: 'half' },
            { key: 'seller', label: 'Lieferant', propertyType: 'string', value: 'OOO »Nordlager«', width: 'half' },
            { key: 'manager', label: 'Sachbearbeitung', propertyType: 'string', value: 'Irina Kotowa', width: 'half' },
            { key: 'lawyer', label: 'Rechtsberatung', propertyType: 'string', value: 'Pawel Jerschow', width: 'half' },
          ],
        },
      ],
    },
    {
      key: 'delivery',
      label: 'Lieferung',
      icon: 'local_shipping',
      groups: [
        {
          key: 'shipping',
          label: 'Zustellung',
          columns: 2,
          fields: [
            { key: 'address', label: 'Lageradresse', propertyType: 'string', value: 'Moskau, Skladotschnaja-Straße 3', width: 'full' },
            { key: 'first', label: 'Erstes Los', propertyType: 'date', value: '2026-11-20', width: 'half' },
            { key: 'last', label: 'Letztes Los', propertyType: 'date', value: '2027-02-20', width: 'half' },
          ],
        },
      ],
    },
  ],
};

const copy = (value) => JSON.parse(JSON.stringify(value));
const empty = () => ({ schema_version: 1, sections: {}, groups: {}, fields: {} });

// Ordnet den gespeicherten Datensatz anhand der Ebenen, angefangen mit der untersten.
// Die Ebenen bestimmen Positionen, Reihenfolge, Namen, Breiten und ausgeblendete Felder.
// Die Komponente sendet eine Ebene und zeigt die Antwort der Anwendung. Eine Anwendung,
// die Ebenen speichert, wertet sie bei jedem Laden aus. Ein Feld ohne Gruppe (group: null) erscheint in
// dem Bereich »Nicht zugeordnet«.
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

// Die Abteilung besitzt die gemeinsame Ebene. Sie blendet das Feld für die Rechtsberatung für alle aus.
const layers = {
  shared: { revision: 3, view: { ...empty(), fields: { lawyer: { hidden: true } } } },
  personal: { revision: 1, view: empty() },
};

const answer = () => {
  const record = resolve(base, [layers.shared.view, layers.personal.view]);
  record.view = {
    layers: copy(layers),
    editable: ['personal'],
    denied: { shared: 'Die gemeinsame Ansicht wird von der Abschnittsverwaltung geändert.' },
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
        if (kind !== 'personal') return { answer: 'refused', message: 'Die gemeinsame Ansicht wird von der Abschnittsverwaltung geändert.' };
        // Ein Schreibzugriff mit alter Revision führt zu einem Konflikt, wenn die Ebene inzwischen geändert wurde.
        // Die Komponente lädt die Karte erneut und weist auf den Konflikt hin.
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
