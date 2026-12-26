// 간단한 단일 페이지 라우터입니다. value가 있고 href가 없는 항목은 버튼이며 해당 섹션은 페이지가 표시합니다.
const sections = {home: '홈', catalog: '카탈로그', light: '조명'};
const router = {
  navigate(value) {
    document.querySelector('#breadcrumbs-router-title').textContent = sections[value] ?? value;
    document.querySelector('#breadcrumbs-router-text').textContent = `섹션 ${sections[value] ?? value} 페이지 라우터가 열었습니다. 문서 주소는 바뀌지 않았습니다.`;
  },
};

const initialize = async () => {
  await customElements.whenDefined('sf-breadcrumbs');
  const crumbs = document.querySelector('#breadcrumbs-router');
  if (!crumbs || crumbs.dataset.exampleReady === 'true') return;
  crumbs.dataset.exampleReady = 'true';
  crumbs.onItemClick((item) => {
    if (item.href || item.ellipsis) return;
    router.navigate(item.value);
  });
};

initialize();
