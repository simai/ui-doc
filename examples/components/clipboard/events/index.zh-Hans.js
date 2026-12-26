const result = document.querySelector('#clipboard-events-result');

// 页面通过按钮事件获取复制结果。
document.addEventListener('sf:copy-success', (event) => {
  result.textContent = `已复制：${event.detail.text}`;
});
document.addEventListener('sf:copy-error', (event) => {
  result.textContent = `复制失败，错误代码：${event.detail.code}`;
});
