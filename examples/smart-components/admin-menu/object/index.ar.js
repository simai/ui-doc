// يوصّل المثال قائمة الإدارة بمضيف التنقّل المحلي.
AdminDemo.serve(AdminDemo.host({context: true}));
document.querySelector('#menu').addEventListener('sf-admin-menu-navigate', (event) => {
  AdminDemo.log(`انتقال: ${event.detail.href}`);
});
