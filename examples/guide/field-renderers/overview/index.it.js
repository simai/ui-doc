// La pagina funge da host: conserva i valori, riceve le modifiche e mostra
// nei propri contenitori il contenuto restituito dal set.
const demo = document.querySelector('[data-field-demo]');
const log = demo.querySelector('[data-field-log]');

// SF.whenFieldRenderers è disponibile dopo l’avvio del loader.
function whenLoader() {
  if (window.SF?.whenFieldRenderers) return Promise.resolve();
  return new Promise((resolve) => window.addEventListener('sf-loader-init', resolve, {once: true}));
}

async function start() {
  await whenLoader();
  // Nessun tag smart carica il set. Questa chiamata lo carica una sola volta dalla base
  // smart e si risolve quando il set è disponibile.
  const set = await SF.whenFieldRenderers();
  const {html, render} = SF;

  const values = {title: 'SIMAI: Pagamenti', weight: 2.5, status: 'live', public: null};
  const fields = {
    title: {key: 'title', label: 'Titolo', propertyType: 'string', required: true},
    weight: {key: 'weight', label: 'Peso', propertyType: 'number', unit: 'kg'},
    status: {key: 'status', label: 'Stato', propertyType: 'choice', options: [
      {value: 'live', label: 'Pubblicato', color: 'success'},
      {value: 'draft', label: 'Bozza', color: 'warning'},
    ]},
    public: {key: 'public', label: 'Disponibile per tutti', propertyType: 'boolean'},
  };
  const host = {
    setFieldValue(field, value) {
      values[field.key] = value;
      log.textContent = `setFieldValue: ${field.key} = ${JSON.stringify(value)}`;
      showValues();
    },
  };

  // Con null e `nothing` manca un valore da mostrare: la pagina visualizza un trattino.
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
