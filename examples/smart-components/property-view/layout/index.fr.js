// L’hôte superpose à la fiche la configuration partagée, verrouillée pour cet utilisateur, puis la configuration personnelle modifiée par « Configurer la vue ». Chaque changement appelle view.save avec la révision de la configuration. « Réinitialiser » supprime la configuration personnelle via view.reset pour retrouver la vue sous-jacente.
const base = {
  record_id: 'record-demo-contract',
  collection: 'docs.demo_contracts',
  revision: 7,
  label: 'Contrat de fourniture № 41/2026',
  sections: [
    {
      key: 'main',
      label: 'Contrat',
      icon: 'description',
      groups: [
        {
          key: 'terms',
          label: 'Conditions',
          columns: 2,
          fields: [
            { key: 'number', label: 'Numéro', propertyType: 'string', value: '41/2026', width: 'half' },
            { key: 'signed', label: 'Signé', propertyType: 'date', value: '2026-10-02', width: 'half' },
            { key: 'amount', label: 'Montant, €', propertyType: 'string', value: '1 280 000', width: 'half' },
            { key: 'payment', label: 'Paiement', propertyType: 'string', value: '50 % à la commande, solde sous 10 jours', width: 'half' },
            { key: 'subject', label: 'Objet', propertyType: 'text', value: 'Fourniture de moulins à café KM-200, 250 pièces, par lots de 50.', width: 'full' },
          ],
        },
        {
          key: 'parties',
          label: 'Parties',
          columns: 2,
          fields: [
            { key: 'buyer', label: 'Client', propertyType: 'string', value: 'Société « Aurore »', width: 'half' },
            { key: 'seller', label: 'Fournisseur', propertyType: 'string', value: 'Société « Entrepôt du Nord »', width: 'half' },
            { key: 'manager', label: 'Responsable', propertyType: 'string', value: 'Irène Martin', width: 'half' },
            { key: 'lawyer', label: 'Juriste', propertyType: 'string', value: 'Paul Bernard', width: 'half' },
          ],
        },
      ],
    },
    {
      key: 'delivery',
      label: 'Distribution',
      icon: 'local_shipping',
      groups: [
        {
          key: 'shipping',
          label: 'Livraison',
          columns: 2,
          fields: [
            { key: 'address', label: 'Adresse de l’entrepôt', propertyType: 'string', value: 'Paris, rue des Entrepôts, 3', width: 'full' },
            { key: 'first', label: 'Premier lot', propertyType: 'date', value: '2026-11-20', width: 'half' },
            { key: 'last', label: 'Dernier lot', propertyType: 'date', value: '2027-02-20', width: 'half' },
          ],
        },
      ],
    },
  ],
};

const copy = (value) => JSON.parse(JSON.stringify(value));
const empty = () => ({ schema_version: 1, sections: {}, groups: {}, fields: {} });

// L’hôte applique les configurations dans l’ordre pour placer, ordonner, nommer, dimensionner et masquer les champs. Le composant transmet une configuration et affiche la réponse. L’hôte recalcule le résultat à chaque lecture. Un champ retiré de tous les groupes (group: null) figure dans « Champs non placés ».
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

// La configuration partagée appartient au service. Elle masque le champ Juriste pour tout le monde.
const layers = {
  shared: { revision: 3, view: { ...empty(), fields: { lawyer: { hidden: true } } } },
  personal: { revision: 1, view: empty() },
};

const answer = () => {
  const record = resolve(base, [layers.shared.view, layers.personal.view]);
  record.view = {
    layers: copy(layers),
    editable: ['personal'],
    denied: { shared: 'L’administrateur de la rubrique gère la vue partagée.' },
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
        if (kind !== 'personal') return { answer: 'refused', message: 'L’administrateur de la rubrique gère la vue partagée.' };
        // Une écriture basée sur une ancienne révision entre en conflit avec une modification concurrente. Le composant recharge la fiche et prévient l’utilisateur.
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
