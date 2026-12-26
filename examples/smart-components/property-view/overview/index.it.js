// Questa pagina ospita sf-property-view. Il componente invia una richiesta e mostra la risposta. Come con un server, il salvataggio restituisce una nuova revisione.
const record = {
  answer: 'applied',
  record: {
    record_id: 'record-demo-solution',
    collection: 'docs.demo_solutions',
    revision: 4,
    label: 'SIMAI: Pagamenti №178',
    sections: [
      {
        key: 'main',
        label: 'Generale',
        rare: false,
        hidden: false,
        groups: [
          {
            key: 'main',
            label: 'Informazioni principali',
            columns: 2,
            fields: [
              { key: 'code', label: 'Codice della soluzione', propertyType: 'string', value: 'simai.payments', width: 'half', required: true },
              { key: 'title', label: 'Nome', propertyType: 'string', value: 'SIMAI: Pagamenti №178', width: 'half', required: true },
              { key: 'section', label: 'Sezione', propertyType: 'record', width: 'half',
                value: { value: 'record-demo-section', label: 'Pagamenti e fatturazione', href: 'https://ui.simai.io/ru/sets/view/table/' } },
              { key: 'version', label: 'Versione', propertyType: 'string', value: '2.4.1', width: 'half' },
              { key: 'summary', label: 'Descrizione', propertyType: 'text', width: 'full',
                value: 'Incassi, rimborsi e riconciliazione bancaria.' },
            ],
          },
          {
            key: 'state',
            label: 'Stato',
            columns: 2,
            fields: [
              { key: 'status', label: 'Stato', propertyType: 'choice', width: 'half', value: 'active',
                options: [
                  { value: 'active', label: 'In sviluppo' },
                  { value: 'frozen', label: 'Sospeso' },
                  { value: 'archived', label: 'Archiviato' },
                ] },
              { key: 'released', label: 'Pubblicato', propertyType: 'date', value: '2026-09-18', width: 'half' },
              { key: 'public', label: 'Accessibile a tutti', propertyType: 'boolean', value: true, width: 'half' },
              { key: 'owner', label: 'Responsabile', propertyType: 'string', value: 'Gruppo integrazioni', width: 'half' },
            ],
          },
        ],
      },
    ],
  },
};

// Viste con nome conservate nell’esempio. L’identificatore non cambia quando la vista viene rinominata. La proprietà `shared` indica a chi appartiene.
const profiles = [
  { id: 'default', label: 'Standard', shared: true },
  { id: 'expert', label: 'Esperto', shared: true },
  { id: 'mine', label: 'Personale', shared: false },
];
let current = 'default';

const copy = (value) => JSON.parse(JSON.stringify(value));

// A ogni lettura l’applicazione restituisce l’elenco memorizzato e la vista selezionata.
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

  // Il pannello offre solo i comandi per i quali l’applicazione dichiara il supporto.
  panel.setHostPort({
    version: '1.7.0',
    capabilities: ['view-settings'],
    async raise(intent, payload) {
      if (intent === 'record.load') return answer();
      if (intent === 'group.save') {
        // Un’applicazione reale valida e restituisce la scheda salvata. Qui accettiamo i valori ricevuti e restituiamo la revisione successiva. Vengono trasmessi solo i campi modificati.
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
        // L’ultima vista condivisa deve restare disponibile agli utenti senza una vista personale.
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
