// 渲染器集在查看和编辑模式下展示各属性类型及其模板。列表取自 SF.fieldRenderers.registry，新版本添加的类型会自动出现。页面负责保存值、为记录选择器提供候选项并接收写入操作。
const gallery = document.querySelector('[data-type-gallery]');
const list = gallery.querySelector('[data-gallery-rows]');
const log = gallery.querySelector('[data-gallery-log]');
const readonlyBox = gallery.querySelector('[data-gallery-readonly]');

function whenLoader() {
  if (window.SF?.whenFieldRenderers) return Promise.resolve();
  return new Promise((resolve) => window.addEventListener('sf-loader-init', resolve, {once: true}));
}

const people = [
  {value: 'u-1', label: '林小雨', avatarText: '林'},
  {value: 'u-2', label: '陈子明', avatarText: '陈'},
];
const records = [
  {value: 'r-178', label: 'SIMAI：支付 #178'},
  {value: 'r-201', label: 'SIMAI：配送 #201'},
];
const regions = [
  {value: 'cn-zj', label: '浙江'},
  {value: 'cn-bj', label: '北京'},
  {value: 'cn-sh', label: '上海'},
];
const statuses = [
  {value: 'live', label: '已发布', color: 'success'},
  {value: 'draft', label: '草稿', color: 'warning'},
  {value: 'archived', label: '已归档'},
];

// 为各类型及模板设置示例字段和值；null 代表该类型的默认模板。
function sample(type, template) {
  const field = {key: template ? `${type}-${template}` : type, propertyType: type, ...(template ? {template} : {})};
  switch (type) {
    case 'string': return [{...field, placeholder: '名称'}, 'SIMAI：支付'];
    case 'phone': return [field, '+8613800000000'];
    case 'password': return [field, {set: true}];
    case 'url': return [field, 'https://simai.io'];
    case 'link': return [field, {href: 'https://simai.io', text: 'SIMAI'}];
    case 'text': return [field, '处理收款、退款及银行对账。'];
    case 'number':
      if (template === 'scale' || template === 'meter') return [field, '64'];
      return [{...field, unit: '千克', decimals: 1}, '2.5'];
    case 'percent': return [field, '64'];
    case 'date': return [field, '2026-10-25'];
    case 'datetime': return [field, '2026-10-25T10:30:00+08:00'];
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
        // 图片来自文档示例图集（D22），与示例文件放在一起。
        const href = gallery.dataset.galleryPicture;
        const image = {label: '封面.svg', mime: 'image/svg+xml', href};
        return [{...field, multiple: template === 'image_list'}, template === 'image_list' ? [image, image] : image];
      }
      return [field, {label: '合同.pdf', mime: 'application/pdf', size: 184320}];
    case 'color': return [field, '#005bbe'];
    case 'include': return [{...field, templateParams: {language: 'html'}}, '<sf-button>保存</sf-button>'];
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
      field.label = variant ? `${typeLabel}：${labelOf(variant, `template-${entry.type}-${variant.id}`)}` : typeLabel;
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
