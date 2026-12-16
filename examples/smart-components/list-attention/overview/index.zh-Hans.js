// 链接操作触发可取消的 sf-list-attention-navigate，路由器可自行导航；按钮触发 sf-list-attention-apply，宿主处理后更新列表。
const initialize = async () => {
  await customElements.whenDefined('sf-list-attention');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const list = document.querySelector('sf-list-attention');
  list.addEventListener('sf-list-attention-navigate', (event) => {
    event.preventDefault();
    docara.example.log('sf-list-attention-navigate', event.detail);
  });
  list.addEventListener('sf-list-attention-apply', (event) => {
    docara.example.log('sf-list-attention-apply', event.detail);
    if (event.detail.action === 'restart') list.items = list.items.filter((item) => item.id !== event.detail.id);
  });
};

initialize();
