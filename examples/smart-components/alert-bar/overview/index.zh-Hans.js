// 提示条本身不保存状态；页面监听操作并记录结果。事件显示在示例框下方的日志中。这里取消默认导航，让示例停留在当前页面。
document.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
