// تؤدّي الصفحة دور المضيف: تحفظ القيم وتستقبل عمليات الكتابة وتعرض
// ما تعيده المجموعة داخل الحاويات المناسبة.
const demo = document.querySelector('[data-field-demo]');
const log = demo.querySelector('[data-field-log]');

// تتوفّر SF.whenFieldRenderers بعد بدء Loader.
function whenLoader() {
  if (window.SF?.whenFieldRenderers) return Promise.resolve();
  return new Promise((resolve) => window.addEventListener('sf-loader-init', resolve, {once: true}));
}

async function start() {
  await whenLoader();
  // لا يوجد وسم ذكي يستدعي المجموعة، لذلك نحمّلها مرة واحدة من بيئة التشغيل المشتركة
  // وننتظر حتى تنتهي من تسجيل نفسها.
  const set = await SF.whenFieldRenderers();
  const {html, render} = SF;

  const values = {title: 'SIMAI: المدفوعات', weight: 2.5, status: 'live', public: null};
  const fields = {
    title: {key: 'title', label: 'العنوان', propertyType: 'string', required: true},
    weight: {key: 'weight', label: 'الوزن', propertyType: 'number', unit: 'كغ'},
    status: {key: 'status', label: 'الحالة', propertyType: 'choice', options: [
      {value: 'live', label: 'منشور', color: 'success'},
      {value: 'draft', label: 'مسوّدة', color: 'warning'},
    ]},
    public: {key: 'public', label: 'متاح للجميع', propertyType: 'boolean'},
  };
  const host = {
    setFieldValue(field, value) {
      values[field.key] = value;
      log.textContent = `setFieldValue: ${field.key} = ${JSON.stringify(value)}`;
      showValues();
    },
  };

  // تدلّ القيمتان null و`nothing` على غياب ما يمكن عرضه، فتعرض الصفحة شرطة.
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
