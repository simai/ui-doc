// 섹션 이름 옆 화살표로 가지를 엽니다. 예제는 현재 페이지 경로를 코드로 열어 카탈로그는 행 아래에, 펌프 장비는 옆에 표시합니다. 항목이 ‘더 보기’ 안팎으로 이동하면 패널이 닫히므로 사용자가 직접 가지를 조작하기 전까지는 경로를 다시 엽니다.
const showOpen = async () => {
  await customElements.whenDefined('sf-menu');
  const menu = document.getElementById('row-panels');
  if (!menu || menu.dataset.exampleReady === 'true') return;
  menu.dataset.exampleReady = 'true';
  let touched = false;
  const open = async () => {
    if (touched) return;
    for (const id of ['catalog', 'pumps']) await menu.open(id);
  };
  menu.addEventListener('sf-menu-toggle', (event) => {
    if (event.detail.source === 'user') touched = true;
  });
  menu.addEventListener('sf-menu-overflow', open);
  await menu.updateComplete;
  await open();
};

showOpen();
