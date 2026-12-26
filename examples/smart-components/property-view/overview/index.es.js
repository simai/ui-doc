// El host local responde a las solicitudes de sf-property-view. El panel dibuja la respuesta del host y recibe una nueva revisión al guardar, como en una aplicación real.
const record = {
  answer: 'applied',
  record: {
    record_id: 'record-demo-solution',
    collection: 'docs.demo_solutions',
    revision: 4,
    label: 'SIMAI: Pagos n.º 178',
    sections: [
      {
        key: 'main',
        label: 'General',
        rare: false,
        hidden: false,
        groups: [
          {
            key: 'main',
            label: 'Principal',
            columns: 2,
            fields: [
              { key: 'code', label: 'Código de la solución', propertyType: 'string', value: 'simai.payments', width: 'half', required: true },
              { key: 'title', label: 'Nombre', propertyType: 'string', value: 'SIMAI: Pagos n.º 178', width: 'half', required: true },
              { key: 'section', label: 'Sección', propertyType: 'record', width: 'half',
                value: { value: 'record-demo-section', label: 'Pagos y facturación', href: '/es/sets/view/table/' } },
              { key: 'version', label: 'Versión', propertyType: 'string', value: '2.4.1', width: 'half' },
              { key: 'summary', label: 'Descripción', propertyType: 'text', width: 'full',
                value: 'Procesamiento de pagos, reembolsos y conciliación bancaria.' },
            ],
          },
          {
            key: 'state',
            label: 'Estado',
            columns: 2,
            fields: [
              { key: 'status', label: 'Estado', propertyType: 'choice', width: 'half', value: 'active',
                options: [
                  { value: 'active', label: 'En desarrollo' },
                  { value: 'frozen', label: 'En pausa' },
                  { value: 'archived', label: 'Archivado' },
                ] },
              { key: 'released', label: 'Publicado', propertyType: 'date', value: '2026-09-18', width: 'half' },
              { key: 'public', label: 'Disponible para todos', propertyType: 'boolean', value: true, width: 'half' },
              { key: 'owner', label: 'Responsable', propertyType: 'string', value: 'Equipo de integraciones', width: 'half' },
            ],
          },
        ],
      },
    ],
  },
};

// El ejemplo conserva estas vistas. El identificador permanece al renombrarlas. shared indica a quién pertenece cada vista.
const profiles = [
  { id: 'default', label: 'Normal', shared: true },
  { id: 'expert', label: 'Experto', shared: true },
  { id: 'mine', label: 'Personal', shared: false },
];
let current = 'default';

const copy = (value) => JSON.parse(JSON.stringify(value));

// Cada lectura devuelve la lista guardada en el host y la vista que se ha aplicado.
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

  // El host declara sus capacidades. El panel solo ofrece las acciones disponibles.
  panel.setHostPort({
    version: '1.7.0',
    capabilities: ['view-settings'],
    async raise(intent, payload) {
      if (intent === 'record.load') return answer();
      if (intent === 'group.save') {
        // En producción, el host valida el registro y devuelve la versión guardada. Aquí acepta los valores y responde con la siguiente revisión para salir de la edición. La solicitud indica sección y grupo y solo incluye los campos modificados.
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
        // Se conserva la última vista compartida para quienes aún no tienen ninguna vista personal.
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
