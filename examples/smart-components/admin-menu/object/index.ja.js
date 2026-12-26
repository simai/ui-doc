// このページには、1つのサーバーが表示されています。ホストは `context` を用いてナビゲーションのロードを処理し、そのオブジェクトのメニューを表示し、その結果を2列目に示します。
AdminDemo.serve(AdminDemo.host({context: true}));
document.querySelector('#menu').addEventListener('sf-admin-menu-navigate', (event) => {
  AdminDemo.log(`移行: ${event.detail.href}`);
});
