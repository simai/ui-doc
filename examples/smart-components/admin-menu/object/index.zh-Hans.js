// 宿主响应 navigation.load 时，通过 context 返回当前服务器的菜单，显示在第二列。
AdminDemo.serve(AdminDemo.host({context: true}));
document.querySelector('#menu').addEventListener('sf-admin-menu-navigate', (event) => {
  AdminDemo.log(`已跳转至 ${event.detail.href}`);
});
