// 언어마다 주소가 있는 사이트입니다. 첫 선택기는 href="/{code}/"에 따라 /en/과 같은 주소를 열고 두 번째는 Docara처럼 나머지 경로를 유지합니다. 두 선택기 모두 change를 취소하여 프레임을 유지하고 목적지만 표시합니다.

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
    status.textContent = `사이트는 다음으로 전환됩니다. ${event.detail.href}`;
  });
  path.addEventListener('change', (event) => {
    event.preventDefault();
    const rest = PAGE.replace(/^\/[^/]+\//u, '/');
    status.textContent = `페이지에서 ${PAGE} 이 사이트는 ~로 전환될 것입니다. /${event.detail.value}${rest}`;
  });
};

initialize();
