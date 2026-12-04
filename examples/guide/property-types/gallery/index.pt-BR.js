// O conjunto de renderizadores mostra cada tipo de propriedade e cada template
// nos modos de visualização e edição. A lista vem do próprio registro do conjunto
// (SF.fieldRenderers.registry). Um tipo adicionado à distribuição aparece
// aqui sem alterar a página. A própria página guarda os valores,
// fornece opções aos seletores de registros e recebe todas as alterações.
const gallery = document.querySelector('[data-type-gallery]');
const list = gallery.querySelector('[data-gallery-rows]');
const log = gallery.querySelector('[data-gallery-log]');
const readonlyBox = gallery.querySelector('[data-gallery-readonly]');

function whenLoader() {
  if (window.SF?.whenFieldRenderers) return Promise.resolve();
  return new Promise((resolve) => window.addEventListener('sf-loader-init', resolve, {once: true}));
}

const people = [
  {value: 'u-1', label: 'Ana Costa', avatarText: 'AC'},
  {value: 'u-2', label: 'Lucas Silva', avatarText: 'LS'},
];
const records = [
  {value: 'r-178', label: 'SIMAI: pagamentos nº 178'},
  {value: 'r-201', label: 'SIMAI: entrega nº 201'},
];
const regions = [
  {value: 'br-mgt', label: 'Paraná'},
  {value: 'br-sp', label: 'São Paulo'},
  {value: 'br-pr', label: 'Curitiba'},
];
const statuses = [
  {value: 'live', label: 'Publicado', color: 'success'},
  {value: 'draft', label: 'Rascunho', color: 'warning'},
  {value: 'archived', label: 'Arquivado'},
];

// Campo e valor de exemplo para cada tipo e template. O valor null usa o padrão do tipo.
function sample(type, template) {
  const field = {key: template ? `${type}-${template}` : type, propertyType: type, ...(template ? {template} : {})};
  switch (type) {
    case 'string': return [{...field, placeholder: 'Título'}, 'SIMAI: pagamentos'];
    case 'phone': return [field, '+12025550100'];
    case 'password': return [field, {set: true}];
    case 'url': return [field, 'https://simai.io'];
    case 'link': return [field, {href: 'https://simai.io', text: 'SIMAI'}];
    case 'text': return [field, 'Processamento de pagamentos, reembolsos e conciliação bancária.'];
    case 'number':
      if (template === 'scale' || template === 'meter') return [field, '64'];
      return [{...field, unit: 'kg', decimals: 1}, '2.5'];
    case 'percent': return [field, '64'];
    case 'date': return [field, '2026-10-25'];
    case 'datetime': return [field, '2026-10-25T10:30:00+03:00'];
    case 'time': return [field, '10:30'];
    case 'boolean': return [field, true];
    case 'choice': return [{...field, options: statuses}, 'live'];
    case 'choices': return [{...field, options: statuses}, ['live', 'draft']];
    case 'user': return [field, people[0]];
    case 'record':
    case 'relation': return [field, records[0]];
    case 'lookup': return [{...field, options: regions}, regions[0]];
    case 'file':
      if (template && template.startsWith('image')) {
        // Imagem do conjunto de documentação (D22), armazenada junto ao exemplo.
        const href = gallery.dataset.galleryPicture;
        const image = {label: 'Capa.svg', mime: 'image/svg+xml', href};
        return [{...field, multiple: template === 'image_list'}, template === 'image_list' ? [image, image] : image];
      }
      return [field, {label: 'Contrato.pdf', mime: 'application/pdf', size: 184320}];
    case 'color': return [field, '#005bbe'];
    case 'include': return [{...field, templateParams: {language: 'html'}}, '<sf-button>Salvar</sf-button>'];
    default: return [field, null];
  }
}

async function start() {
  await whenLoader();
  const set = await SF.whenFieldRenderers();
  const {html, render} = SF;
  const labelOf = (item, key) => SF.pageText({en: {[key]: item.label.en}}, key, gallery, 'sf-field-renderers');

  const rows = [];
  for (const entry of set.registry) {
    for (const template of entry.templates) {
      const variant = template.default ? null : template;
      const [field, value] = sample(entry.type, variant?.id);
      const typeLabel = labelOf(entry, `type-${entry.type}`);
      field.label = variant ? `${typeLabel}: ${labelOf(variant, `template-${entry.type}-${variant.id}`)}` : typeLabel;
      rows.push({entry, variant, field, value});
    }
  }
  const values = Object.fromEntries(rows.map((row) => [row.field.key, row.value]));
  const pages = {user: people, record: records, relation: records};

  const host = {
    setFieldValue(field, value) {
      values[field.key] = value;
      log.textContent = `setFieldValue: ${field.key} = ${JSON.stringify(value)}`;
      draw();
    },
    getFieldOptionsPage(field) {
      return {items: pages[field.propertyType] || [], status: 'ready', nextCursor: null};
    },
    loadFieldOptions() {},
    getFieldOptionSearch() { return ''; },
    setFieldOptionSearch() {},
  };

  const nothing = (content) => (content === null || content === undefined || content === SF.nothing ? '—' : content);

  function draw() {
    const readonly = readonlyBox.hasAttribute('checked');
    render(rows.map(({entry, variant, field}) => {
      const shown = readonly ? {...field, readonly: true} : field;
      return html`
        <div class="grid grid-col-1 sm:grid-col-3 gap-2 items-cross-start">
          <div class="flex flex-col">
            <span>${field.label}</span>
            <code class="sf-body-small color-on-surface-variant">${entry.type}${variant ? ` · ${variant.id}` : ''}</code>
          </div>
          <div>${nothing(set.renderViewField(field, values[field.key], host))}</div>
          <div>${nothing(set.renderEditField(shown, values[field.key], host, {size: '1/2'}))}</div>
        </div>`;
    }), list);
  }

  readonlyBox.addEventListener('change', draw);
  draw();
}

start().catch((error) => { log.textContent = error.message; });
