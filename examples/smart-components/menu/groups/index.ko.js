// 접을 수 있는 그룹은 ID가 포함된 sf-menu-toggle을 보내며 접을 수 없는 그룹은 toggle(id)에 "fixed"를 반환합니다. 예제는 sf-menu-navigate를 취소하고 로그에 기록해 페이지 이동을 막습니다.
const initialize = async () => {
  await customElements.whenDefined('sf-menu');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.querySelectorAll('sf-menu').forEach((menu) => {
    menu.addEventListener('sf-menu-toggle', (event) => {
      docara.example.log('sf-menu-toggle', event.detail);
    });
    menu.addEventListener('sf-menu-navigate', (event) => {
      event.preventDefault();
      docara.example.log('sf-menu-navigate', {id: event.detail.id, href: event.detail.href});
    });
  });
  const menu = document.getElementById('groups-open');
  docara.example.log('toggle("site")', await menu.toggle('site'));
};

initialize();
