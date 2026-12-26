// Diese Seite übernimmt die Rolle der Anwendung für einen Datensatz.
//
// sf-view-properties verwaltet keine Daten. Die Komponente sendet eine Anforderung
// und zeigt die Antwort der Anwendung. In diesem Beispiel übernimmt die Seite diese Rolle.
// Beim Speichern liefert sie wie eine echte Anwendung eine neue Revision zurück.

const record = {
  answer: 'applied',
  record: {
    record_id: 'record-demo-solution',
    collection: 'docs.demo_solutions',
    revision: 4,
    label: 'SIMAI-Zahlungen Nr. 178',
    sections: [
      {
        key: 'main',
        label: 'Allgemein',
        rare: false,
        hidden: false,
        groups: [
          {
            key: 'main',
            label: 'Stammdaten',
            columns: 2,
            fields: [
              { key: 'code', label: 'Lösungscode', propertyType: 'string', value: 'simai.payments', width: 'half', required: true },
              { key: 'title', label: 'Name', propertyType: 'string', value: 'SIMAI-Zahlungen Nr. 178', width: 'half', required: true },
              { key: 'section', label: 'Abschnitt', propertyType: 'record', width: 'half',
                value: { value: 'record-demo-section', label: 'Zahlungen und Abrechnung', href: '/de/sets/view/table/' } },
              { key: 'version', label: 'Version', propertyType: 'string', value: '2.4.1', width: 'half' },
              { key: 'summary', label: 'Beschreibung', propertyType: 'text', width: 'full',
                value: 'Zahlungen annehmen, Rückerstattungen veranlassen und Bankdaten abgleichen.' },
            ],
          },
          {
            key: 'state',
            label: 'Zustand',
            columns: 2,
            fields: [
              { key: 'status', label: 'Status', propertyType: 'choice', width: 'half', value: 'active',
                options: [
                  { value: 'active', label: 'In Entwicklung' },
                  { value: 'frozen', label: 'Pausiert' },
                  { value: 'archived', label: 'Archiviert' },
                ] },
              { key: 'released', label: 'Veröffentlicht am', propertyType: 'date', value: '2026-09-18', width: 'half' },
              { key: 'public', label: 'Für alle verfügbar', propertyType: 'boolean', value: true, width: 'half' },
              { key: 'owner', label: 'Verantwortlich', propertyType: 'string', value: 'Integrationsteam', width: 'half' },
            ],
          },
        ],
      },
    ],
  },
};

// Die Anwendung verwaltet benannte Ansichten. Beim Umbenennen bleibt die ID erhalten.
// `shared` gibt an, ob die Ansicht gemeinsam genutzt wird.
const profiles = [
  { id: 'default', label: 'Standard', shared: true },
  { id: 'expert', label: 'Erweitert', shared: true },
  { id: 'mine', label: 'Persönlich', shared: false },
];
let current = 'default';

const copy = (value) => JSON.parse(JSON.stringify(value));

// Beim Laden liefert die Anwendung die Liste und die ausgewählte Ansicht zurück.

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

  // Die Komponente zeigt nur Bedienelemente für Funktionen an, die die
  // Anwendung als Fähigkeiten meldet.
  panel.setHostPort({
    version: '1.7.0',
    capabilities: ['view-settings'],
    async raise(intent, payload) {
      if (intent === 'record.load') return answer();
      if (intent === 'group.save') {
        // Eine echte Anwendung prüft die Eingaben und gibt den gespeicherten Datensatz zurück.
        // Dieses Beispiel übernimmt die Werte unverändert und antwortet mit der neuen Revision.
        // Damit beendet die Datensatzkarte die Bearbeitung.
        // Die Anforderung benennt den Abschnitt und die Gruppe. Sie enthält nur
        // die geänderten Felder.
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
        // Die letzte gemeinsame Ansicht bleibt als Vorgabe für Personen erhalten,
        // die keine persönliche Ansicht angelegt haben.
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
