// Die Seite übernimmt die Host-Aufgaben. Sie verwaltet die Werte, verarbeitet Schreibvorgänge
// und zeigt die Ausgabe des Sets in den eigenen Containern an.
const demo = document.querySelector('[data-field-demo]');
const log = demo.querySelector('[data-field-log]');

// SF.whenFieldRenderers steht nach dem Start des Loaders zur Verfügung.
function whenLoader() {
  if (window.SF?.whenFieldRenderers) return Promise.resolve();
  return new Promise((resolve) => window.addEventListener('sf-loader-init', resolve, {once: true}));
}

async function start() {
  await whenLoader();
  // Da kein Smart-Tag das Set anfordert, wird es einmal über die Smart-Basis geladen.
  // Das Promise wird erfüllt, sobald das Set sich registriert hat.
  const set = await SF.whenFieldRenderers();
  const {html, render} = SF;

  const values = {title: 'SIMAI: Zahlungen', weight: 2.5, status: 'live', public: null};
  const fields = {
    title: {key: 'title', label: 'Bezeichnung', propertyType: 'string', required: true},
    weight: {key: 'weight', label: 'Gewicht', propertyType: 'number', unit: 'kg'},
    status: {key: 'status', label: 'Status', propertyType: 'choice', options: [
      {value: 'live', label: 'Veröffentlicht', color: 'success'},
      {value: 'draft', label: 'Entwurf', color: 'warning'},
    ]},
    public: {key: 'public', label: 'Für alle sichtbar', propertyType: 'boolean'},
  };
  const host = {
    setFieldValue(field, value) {
      values[field.key] = value;
      log.textContent = `setFieldValue: ${field.key} = ${JSON.stringify(value)}`;
      showValues();
    },
  };

  // null und `nothing` bedeuten beide, dass es nichts anzuzeigen gibt. Die Seite zeigt einen Gedankenstrich.
  const row = (label, content) => html`
    <div class="flex gap-1 items-cross-center">
      <span class="color-on-surface-variant">${label}</span>
      ${content === null || content === undefined || content === SF.nothing ? '—' : content}
    </div>`;

  function showValues() {
    render(Object.values(fields).map((field) =>
      row(field.label, set.renderViewField(field, values[field.key]))), demo.querySelector('[data-field-view]'));
  }

  showValues();
  render([
    row(fields.title.label, set.renderEditField(fields.title, values.title, host, {size: '1/2'})),
    row(fields.public.label, set.renderEditField(fields.public, values.public, host, {size: '1/2'})),
  ], demo.querySelector('[data-field-edit]'));
  demo.querySelector('[data-field-cell]').textContent =
    `renderCellField(status, 'live') →\n${JSON.stringify(set.renderCellField(fields.status, 'live'), null, 2)}`;
}

start().catch((error) => { log.textContent = error.message; });
