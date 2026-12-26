// 페이지에 서버 한 대를 표시합니다. 호스트가 navigation.load에 객체
// 메뉴인 `context`로 응답하면 두 번째 열에 메뉴를 표시합니다.
AdminDemo.serve(AdminDemo.host({context: true}));
document.querySelector('#menu').addEventListener('sf-admin-menu-navigate', (event) => {
  AdminDemo.log(`이동: ${event.detail.href}`);
});
