// 页面充当宿主，保存字段值、接收写入，并在自己的容器中显示渲染器返回的内容。
const demo = document.querySelector('[data-field-demo]');
const log = demo.querySelector('[data-field-log]');

// 加载器启动后即可使用 SF.whenFieldRenderers。
function whenLoader() {
  if (window.SF?.whenFieldRenderers) return Promise.resolve();
  return new Promise((resolve) => window.addEventListener('sf-loader-init', resolve, {once: true}));
}

async function start() {
  await whenLoader();
  // 这里没有智能标签来引入渲染器集，因此从智能组件基础模块加载一次，并等待渲染器集完成注册。
  const set = await SF.whenFieldRenderers();
  const {html, render} = SF;

  const values = {title: 'SIMAI：支付', weight: 2.5, status: 'live', public: null};
  const fields = {
    title: {key: 'title', label: '名称', propertyType: 'string', required: true},
    weight: {key: 'weight', label: '重量', propertyType: 'number', unit: '千克'},
    status: {key: 'status', label: '状态', propertyType: 'choice', options: [
      {value: 'live', label: '已发布', color: 'success'},
      {value: 'draft', label: '草稿', color: 'warning'},
    ]},
    public: {key: 'public', label: '公开', propertyType: 'boolean'},
  };
  const host = {
    setFieldValue(field, value) {
      values[field.key] = value;
      log.textContent = `setFieldValue: ${field.key} = ${JSON.stringify(value)}`;
      showValues();
    },
  };

  // null 和 nothing 都表示没有可显示的值，页面用破折号占位。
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
