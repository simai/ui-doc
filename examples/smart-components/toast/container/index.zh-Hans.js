// 容器从页面加载时就作为实时区域存在，新加入的提示会被读出，提示本身无需再设 role。容器控制位置、顺序和间距；提示在关闭或超时后移除自身。
const initializeToastContainer = () => {
  const trigger = document.getElementById('toast-container-trigger');
  const container = document.getElementById('toast-container-demo');
  if (!trigger || !container || trigger.dataset.exampleReady === 'true') return;
  trigger.dataset.exampleReady = 'true';

  trigger.addEventListener('click', () => {
    const toast = document.createElement('sf-toast');
    toast.setAttribute('status', 'success');
    toast.setAttribute('icon', 'check_circle');
    toast.setAttribute('heading', '草稿已保存');
    toast.setAttribute('duration', '5000');
    toast.setAttribute('close-label', '关闭消息');
    container.append(toast);
  });
};

initializeToastContainer();
