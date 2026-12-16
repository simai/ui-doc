document.documentElement.lang = 'zh-Hans';

customElements.whenDefined('sf-tile-metric').then(() => {
  SF.language.register('sf-tile-metric', 'zh-Hans', {
    "untitled": "指标",
    "no-value": "—",
    "loading": "正在加载",
    "limit": "{value}，总计 {max}",
    "limit-name": "{label}：已使用",
    "change-up": "上升",
    "change-down": "下降",
    "change-flat": "无变化",
    "status-success": "正常",
    "status-info": "信息",
    "status-warning": "警告",
    "status-error": "错误"
  });
});

// 可打开的指标块是一个按钮。点击时会发送含元素 id 的 sf-tile-metric-open，由页面打开详情。

const initialize = async () => {
  await customElements.whenDefined('sf-tile-metric');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('sf-tile-metric-open', (event) => {
    docara.example.log('sf-tile-metric-open', event.detail);
  });
};

initialize();
