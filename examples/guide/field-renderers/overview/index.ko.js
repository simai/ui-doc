// 페이지가 호스트 역할을 합니다. 값을 보관하고 변경을 받아 렌더러가 반환한 결과를 표시합니다.
const demo = document.querySelector('[data-field-demo]');
const log = demo.querySelector('[data-field-log]');

// Loader가 시작되면 SF.whenFieldRenderers를 사용할 수 있습니다.
function whenLoader() {
  if (window.SF?.whenFieldRenderers) return Promise.resolve();
  return new Promise((resolve) => window.addEventListener('sf-loader-init', resolve, {once: true}));
}

async function start() {
  await whenLoader();
  // 이 모음은 Smart 태그가 불러오지 않습니다. Smart의 기본 경로에서 한 번 로드한 뒤 등록을 기다립니다.
  const set = await SF.whenFieldRenderers();
  const {html, render} = SF;

  const values = {title: 'SIMAI 결제', weight: 2.5, status: 'live', public: null};
  const fields = {
    title: {key: 'title', label: '이름', propertyType: 'string', required: true},
    weight: {key: 'weight', label: '무게', propertyType: 'number', unit: 'kg'},
    status: {key: 'status', label: '상태', propertyType: 'choice', options: [
      {value: 'live', label: '게시됨', color: 'success'},
      {value: 'draft', label: '초안', color: 'warning'},
    ]},
    public: {key: 'public', label: '모두에게 공개', propertyType: 'boolean'},
  };
  const host = {
    setFieldValue(field, value) {
      values[field.key] = value;
      log.textContent = `setFieldValue: ${field.key} = ${JSON.stringify(value)}`;
      showValues();
    },
  };

  // null과 nothing은 표시할 내용이 없다는 뜻이므로 페이지에 줄표를 표시합니다.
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
