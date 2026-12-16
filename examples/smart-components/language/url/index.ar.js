// موقع يحتوي على عنوان لكل لغة. يحتوي الملتقط الأول على النمط href — "/ — code — /"، لذلك يفتح الخيار /en/؛ والثاني يحتفظ ببقية المسار، كما يفعل موقع Docara. يلغي كلاهما change هنا بحيث يبقى إطار المثال حيث هو، ويقول أين سيذهب الموقع.

const PAGE = '/ru/docs/install/';

const initialize = async () => {
  await customElements.whenDefined('sf-language');
  const pattern = document.querySelector('#language-url');
  const path = document.querySelector('#language-url-path');
  const status = document.querySelector('#language-url-status');
  if (!pattern || !path || !status || pattern.dataset.exampleReady === 'true') return;
  pattern.dataset.exampleReady = 'true';
  pattern.addEventListener('change', (event) => {
    event.preventDefault();
    status.textContent = `الموقع سوف يتنقل إلى ${event.detail.href}`;
  });
  path.addEventListener('change', (event) => {
    event.preventDefault();
    const rest = PAGE.replace(/^\/[^/]+\//u, '/');
    status.textContent = `من الصفحة ${PAGE} الموقع سوف يتنقل إلى /${event.detail.value}${rest}`;
  });
};

initialize();
