// 普通按钮通过属性复制。data-sf-copy 提供文本，data-sf-copy-target 指向来源元素。
// 反馈与复制组件一致，结果由 sf:copy-success {text, method} 或 sf:copy-error {code} 事件返回。
if (!document.body.dataset.exampleReady) {
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('sf:copy-success', (event) => docara.example.log('sf:copy-success', event.detail));
  document.addEventListener('sf:copy-error', (event) => docara.example.log('sf:copy-error', event.detail));
}
