// La página actúa como anfitrión: conserva los valores, recibe los cambios y muestra
// lo que devuelve el conjunto en sus propios contenedores.
const demo = document.querySelector('[data-field-demo]');
const log = demo.querySelector('[data-field-log]');

// SF.whenFieldRenderers está disponible cuando se inicia Loader.
function whenLoader() {
  if (window.SF?.whenFieldRenderers) return Promise.resolve();
  return new Promise((resolve) => window.addEventListener('sf-loader-init', resolve, {once: true}));
}

async function start() {
  await whenLoader();
  // Sin una etiqueta Smart que solicite el conjunto, lo cargamos una vez desde la base Smart.
  // La promesa se resuelve cuando el conjunto está disponible.
  const set = await SF.whenFieldRenderers();
  const {html, render} = SF;

  const values = {title: 'SIMAI: Pagos', weight: 2.5, status: 'live', public: null};
  const fields = {
    title: {key: 'title', label: 'Nombre', propertyType: 'string', required: true},
    weight: {key: 'weight', label: 'Peso', propertyType: 'number', unit: 'kg'},
    status: {key: 'status', label: 'Estado', propertyType: 'choice', options: [
      {value: 'live', label: 'Publicado', color: 'success'},
      {value: 'draft', label: 'Borrador', color: 'warning'},
    ]},
    public: {key: 'public', label: 'Visible para todos', propertyType: 'boolean'},
  };
  const host = {
    setFieldValue(field, value) {
      values[field.key] = value;
      log.textContent = `setFieldValue: ${field.key} = ${JSON.stringify(value)}`;
      showValues();
    },
  };

  // Tanto null como `nothing` indican que no hay contenido. La página muestra una raya.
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
