// ページがホストとして値を保持し、書き込みを受け取ります。セットの出力はページ側のコンテナーに描画します。
const demo = document.querySelector('[data-field-demo]');
const log = demo.querySelector('[data-field-log]');

// Loader の起動後に SF.whenFieldRenderers を利用できます。
function whenLoader() {
  if (window.SF?.whenFieldRenderers) return Promise.resolve();
  return new Promise((resolve) => window.addEventListener('sf-loader-init', resolve, {once: true}));
}

async function start() {
  await whenLoader();
  // ページ内に該当するスマート要素がないため、スマート基盤からセットを一度だけ読み込みます。登録が終わると完了します。
  const set = await SF.whenFieldRenderers();
  const {html, render} = SF;

  const values = {title: 'SIMAI: 決済', weight: 2.5, status: 'live', public: null};
  const fields = {
    title: {key: 'title', label: '名前', propertyType: 'string', required: true},
    weight: {key: 'weight', label: '重量', propertyType: 'number', unit: 'kg'},
    status: {key: 'status', label: 'ステータス', propertyType: 'choice', options: [
      {value: 'live', label: '公開済み', color: 'success'},
      {value: 'draft', label: '下書き', color: 'warning'},
    ]},
    public: {key: 'public', label: 'すべての人に公開', propertyType: 'boolean'},
  };
  const host = {
    setFieldValue(field, value) {
      values[field.key] = value;
      log.textContent = `setFieldValue: ${field.key} = ${JSON.stringify(value)}`;
      showValues();
    },
  };

  // 有効な表示内容がない場合（null または nothing）はダッシュを表示します。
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
