document.documentElement.lang = 'zh-Hans';

customElements.whenDefined('sf-list-description').then(() => {
  SF.language.register('sf-list-description', 'zh-Hans', {
    "empty-text": "未设置",
    "copy": "复制：{label}",
    "action": "{action}：{label}",
    "help": "详细了解：{label}",
    "status-success": "正常",
    "status-warning": "警告",
    "status-error": "错误",
    "status-info": "信息"
  });
});

// 点击值链接会先触发 sf-list-description-navigate。有路由的页面可取消默认跳转并自行导航；此处将请求写入日志。
const initialize = async () => {
  await customElements.whenDefined('sf-list-description');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.querySelector('sf-list-description').addEventListener('sf-list-description-navigate', (event) => {
    event.preventDefault();
    docara.example.log('sf-list-description-navigate', event.detail);
  });
};

initialize();
