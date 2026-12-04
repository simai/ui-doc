// 设置按卡片分组，操作按钮放在最后一张卡片下。
// 保存前检查必填名称：为空时聚焦该字段，否则显示成功通知。“取消”恢复初始值。
const initialize = async () => {
  await Promise.all(['sf-input', 'sf-button'].map((tag) => customElements.whenDefined(tag)));
  const form = document.querySelector('#settings-form');
  const name = document.querySelector('#settings-name');
  const toasts = document.querySelector('#settings-toasts');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';

  name.addEventListener('input', () => {
    if (String(name.value ?? '').trim()) name.removeAttribute('invalid');
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!String(name.value ?? '').trim()) {
      name.setAttribute('invalid', '');
      name.focus();
      docara.example.log('invalid', {field: 'name'});
      return;
    }
    const toast = document.createElement('sf-toast');
    toast.setAttribute('status', 'success');
    toast.setAttribute('icon', 'check_circle');
    toast.setAttribute('title', '设置已保存');
    toast.setAttribute('duration', '5000');
    toasts.append(toast);
    docara.example.log('submit', Object.fromEntries(new FormData(form)));
  });
  form.addEventListener('reset', () => {
    name.removeAttribute('invalid');
    docara.example.log('reset', {});
  });
};

initialize();
