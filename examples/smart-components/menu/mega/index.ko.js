// 카탈로그의 region: "catalog"는 헤더 너비의 패널에 하위 섹션별 열을 엽니다. 메뉴 안에 <template slot="region-catalog">가 없으면 자식 항목에서 내용을 생성합니다. ‘더 보기’ 항목 재배치로 패널이 닫히면 사용자가 직접 가지를 조작하기 전까지 예제가 다시 엽니다.
const showOpen = async () => {
  await customElements.whenDefined('sf-menu');
  const menu = document.getElementById('row-region');
  if (!menu || menu.dataset.exampleReady === 'true') return;
  menu.dataset.exampleReady = 'true';
  let touched = false;
  const open = async () => {
    if (touched) return;
    for (const id of ['catalog']) await menu.open(id);
  };
  menu.addEventListener('sf-menu-toggle', (event) => {
    if (event.detail.source === 'user') touched = true;
  });
  menu.addEventListener('sf-menu-overflow', open);
  await menu.updateComplete;
  await open();
};

showOpen();
