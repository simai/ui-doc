// Il set mostra ogni tipo di proprietà e ogni template sia in visualizzazione
// sia in modifica. L’elenco proviene dal registro del set
// (SF.fieldRenderers.registry): un tipo aggiunto a un rilascio compare automaticamente.
// La pagina funge da host: conserva i valori, fornisce opzioni ai selettori di record
// e riceve le modifiche.
const gallery = document.querySelector('[data-type-gallery]');
const list = gallery.querySelector('[data-gallery-rows]');
const log = gallery.querySelector('[data-gallery-log]');
const readonlyBox = gallery.querySelector('[data-gallery-readonly]');

function whenLoader() {
  if (window.SF?.whenFieldRenderers) return Promise.resolve();
  return new Promise((resolve) => window.addEventListener('sf-loader-init', resolve, {once: true}));
}

const people = [
  {value: 'u-1', label: 'Anna Martini', avatarText: 'AM'},
  {value: 'u-2', label: 'Luca Rossi', avatarText: 'LR'},
];
const records = [
  {value: 'r-178', label: 'SIMAI: Pagamenti n. 178'},
  {value: 'r-201', label: 'SIMAI: Spedizioni n. 201'},
];
const regions = [
  {value: 'IT-52', label: 'Toscana'},
  {value: 'IT-25', label: 'Lombardia'},
  {value: 'IT-82', label: 'Sicilia'},
];
const statuses = [
  {value: 'live', label: 'Pubblicato', color: 'success'},
  {value: 'draft', label: 'Bozza', color: 'warning'},
  {value: 'archived', label: 'Archiviato'},
];

// Campo e valore di esempio per tipo e template. null indica il template predefinito.
function sample(type, template) {
  const field = {key: template ? `${type}-${template}` : type, propertyType: type, ...(template ? {template} : {})};
  switch (type) {
    case 'string': return [{...field, placeholder: 'Titolo'}, 'SIMAI: Pagamenti'];
    case 'phone': return [field, '+390212345678'];
    case 'password': return [field, {set: true}];
    case 'url': return [field, 'https://simai.io'];
    case 'link': return [field, {href: 'https://simai.io', text: 'SIMAI'}];
    case 'text': return [field, 'Elaborazione dei pagamenti, rimborsi e riconciliazione bancaria.'];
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
        // Illustrazione della documentazione (D22), inclusa tra le risorse dell’esempio.
        const href = gallery.dataset.galleryPicture;
        const image = {label: 'Copertina.svg', mime: 'image/svg+xml', href};
        return [{...field, multiple: template === 'image_list'}, template === 'image_list' ? [image, image] : image];
      }
      return [field, {label: 'Contratto.pdf', mime: 'application/pdf', size: 184320}];
    case 'color': return [field, '#005bbe'];
    case 'include': return [{...field, templateParams: {language: 'html'}}, '<sf-button>Salva</sf-button>'];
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
