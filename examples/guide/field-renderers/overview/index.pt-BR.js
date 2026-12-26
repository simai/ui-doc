// A página hospeda o exemplo: guarda os valores, recebe as alterações e exibe o que
// o conjunto devolve nos seus próprios contêineres.
const demo = document.querySelector('[data-field-demo]');
const log = demo.querySelector('[data-field-log]');

// SF.whenFieldRenderers fica disponível quando o Loader inicia.
function whenLoader() {
  if (window.SF?.whenFieldRenderers) return Promise.resolve();
  return new Promise((resolve) => window.addEventListener('sf-loader-init', resolve, {once: true}));
}

async function start() {
  await whenLoader();
  // Nenhuma tag inteligente carrega esse conjunto. Este exemplo o carrega uma vez pela base Smart e
  // aguarda o registro do conjunto.
  const set = await SF.whenFieldRenderers();
  const {html, render} = SF;

  const values = {title: 'SIMAI: pagamentos', weight: 2.5, status: 'live', public: null};
  const fields = {
    title: {key: 'title', label: 'Título', propertyType: 'string', required: true},
    weight: {key: 'weight', label: 'Peso', propertyType: 'number', unit: 'kg'},
    status: {key: 'status', label: 'Status', propertyType: 'choice', options: [
      {value: 'live', label: 'Publicado', color: 'success'},
      {value: 'draft', label: 'Rascunho', color: 'warning'},
    ]},
    public: {key: 'public', label: 'Disponível para todos', propertyType: 'boolean'},
  };
  const host = {
    setFieldValue(field, value) {
      values[field.key] = value;
      log.textContent = `setFieldValue: ${field.key} = ${JSON.stringify(value)}`;
      showValues();
    },
  };

  // Tanto null quanto `nothing` indicam ausência de conteúdo. A página exibe um travessão.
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
