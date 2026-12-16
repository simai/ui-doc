// Cette page héberge sf-property-view. Le composant émet une intention et affiche la réponse. Comme avec un serveur, un enregistrement réussi renvoie une nouvelle révision.
const record = {
  answer: 'applied',
  record: {
    record_id: 'record-demo-solution',
    collection: 'docs.demo_solutions',
    revision: 4,
    label: 'SIMAI: Paiements №178',
    sections: [
      {
        key: 'main',
        label: 'Général',
        rare: false,
        hidden: false,
        groups: [
          {
            key: 'main',
            label: 'Informations principales',
            columns: 2,
            fields: [
              { key: 'code', label: 'Code de la solution', propertyType: 'string', value: 'simai.payments', width: 'half', required: true },
              { key: 'title', label: 'Nom', propertyType: 'string', value: 'SIMAI: Paiements №178', width: 'half', required: true },
              { key: 'section', label: 'Rubrique', propertyType: 'record', width: 'half',
                value: { value: 'record-demo-section', label: 'Paiements et facturation', href: 'https://ui.simai.io/ru/sets/view/table/' } },
              { key: 'version', label: 'Version', propertyType: 'string', value: '2.4.1', width: 'half' },
              { key: 'summary', label: 'Description', propertyType: 'text', width: 'full',
                value: 'Encaissements, remboursements et rapprochement bancaire.' },
            ],
          },
          {
            key: 'state',
            label: 'État',
            columns: 2,
            fields: [
              { key: 'status', label: 'Statut', propertyType: 'choice', width: 'half', value: 'active',
                options: [
                  { value: 'active', label: 'En développement' },
                  { value: 'frozen', label: 'Suspendu' },
                  { value: 'archived', label: 'Archivé' },
                ] },
              { key: 'released', label: 'Publié', propertyType: 'date', value: '2026-09-18', width: 'half' },
              { key: 'public', label: 'Accessible à tous', propertyType: 'boolean', value: true, width: 'half' },
              { key: 'owner', label: 'Responsable', propertyType: 'string', value: 'Équipe des intégrations', width: 'half' },
            ],
          },
        ],
      },
    ],
  },
};

// Vues nommées conservées par l’exemple. L’identifiant persiste lors d’un renommage. La propriété `shared` indique à qui appartient la vue.
const profiles = [
  { id: 'default', label: 'Standard', shared: true },
  { id: 'expert', label: 'Expert', shared: true },
  { id: 'mine', label: 'Personnel', shared: false },
];
let current = 'default';

const copy = (value) => JSON.parse(JSON.stringify(value));

// À chaque lecture, l’hôte renvoie la liste qu’il conserve et la vue retenue.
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

  // Le panneau propose uniquement les commandes dont l’hôte déclare prendre en charge la fonctionnalité.
  panel.setHostPort({
    version: '1.7.0',
    capabilities: ['view-settings'],
    async raise(intent, payload) {
      if (intent === 'record.load') return answer();
      if (intent === 'group.save') {
        // Un véritable hôte valide et renvoie la fiche enregistrée. Ici, on accepte les valeurs fournies et on renvoie la révision suivante. Seuls les champs modifiés sont transmis.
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
        // La dernière vue partagée doit rester disponible pour les utilisateurs qui n’ont pas de vue personnelle.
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
